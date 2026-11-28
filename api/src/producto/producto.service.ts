import { eq } from "drizzle-orm";
import type { Database } from "../db/client.ts";
import { producto } from "./producto.schema.ts";
import {
	InvalidProductError,
	ProductNotFoundError,
} from "./types/producto.errors.ts";
import {
	type CreateProductInput,
	type UpdateProductInput,
	createProductSchema,
	productIdSchema,
	updateProductSchema,
} from "./types/producto.validation.ts";

type Dependencies = { db: Database };

const parseId = (raw: string): number => {
	const parsed = productIdSchema.safeParse(raw);
	if (!parsed.success) throw new ProductNotFoundError(raw);
	return parsed.data;
};

export const createProductoService = ({ db }: Dependencies) => ({
	list: () => db.query.producto.findMany({ orderBy: { id: "asc" } }),

	get: async (rawId: string) => {
		const id = parseId(rawId);
		const row = await db.query.producto.findFirst({ where: { id } });
		if (!row) throw new ProductNotFoundError(id);
		return row;
	},

	create: async (rawBody: string) => {
		const parsed = createProductSchema.safeParse(JSON.parse(rawBody));
		if (!parsed.success) throw new InvalidProductError(JSON.stringify(parsed.error.issues));
		const [created] = await db.insert(producto).values(parsed.data).returning();
		return created;
	},

	update: async (rawId: string, rawBody: string) => {
		const id = parseId(rawId);
		const parsed = updateProductSchema.safeParse(JSON.parse(rawBody));
		if (!parsed.success) throw new InvalidProductError(JSON.stringify(parsed.error.issues));
		const [updated] = await db
			.update(producto)
			.set(parsed.data)
			.where(eq(producto.id, id))
			.returning();
		if (!updated) throw new ProductNotFoundError(id);
		return updated;
	},

	remove: async (rawId: string) => {
		const id = parseId(rawId);
		const [deleted] = await db.delete(producto).where(eq(producto.id, id)).returning();
		if (!deleted) throw new ProductNotFoundError(id);
		return { id };
	},

	/** Guarda la imagen en disco y actualiza `imageUrl` del producto. */
	setImage: async (rawId: string, file: File) => {
		const id = parseId(rawId);
		const extension = file.name.split(".").pop()?.toLowerCase() ?? "png";
		const safeExt = ["png", "jpg", "jpeg", "webp", "svg"].includes(extension)
			? extension
			: "png";
		const publicPath = `/uploads/${id}.${safeExt}`;
		// Crear la carpeta si no existe (Bun.write no la crea)
		const { mkdirSync } = await import("node:fs");
		mkdirSync("./data/uploads", { recursive: true });
		
		const { write } = await import("bun");
		await write(`./data${publicPath}`, file);
		const [updated] = await db
			.update(producto)
			.set({ imageUrl: publicPath })
			.where(eq(producto.id, id))
			.returning();
		if (!updated) throw new ProductNotFoundError(id);
		return updated;
	},
});

export type ProductoService = ReturnType<typeof createProductoService>;
