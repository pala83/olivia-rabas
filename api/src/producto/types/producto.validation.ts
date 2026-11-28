import { z } from "zod";
import { idSchema } from "../../shared/types/shared.validation.ts";
import { PRODUCT_CATEGORIES } from "../producto.schema.ts";

const priceCentsSchema = z
	.number({ error: "priceCents debe ser un número entero de centavos" })
	.int({ error: "priceCents debe ser un entero (centavos)" })
	.nonnegative({ error: "priceCents no puede ser negativo" });

export const productIdSchema = idSchema;

/** Crear: nombre, categoría y precio obligatorios; el resto opcional. */
export const createProductSchema = z.object({
	name: z
		.string({ error: "El nombre debe ser texto" })
		.trim()
		.min(1, { error: "El nombre no puede estar vacío" })
		.max(80, { error: "El nombre no puede superar 80 caracteres" }),
	category: z.enum(PRODUCT_CATEGORIES, {
		error: `category debe ser ${PRODUCT_CATEGORIES.join(" o ")}`,
	}),
	priceCents: priceCentsSchema,
	containsAlcohol: z.boolean().nullish().transform((v) => v ?? null),
	brand: z
		.string({ error: "La marca debe ser texto" })
		.trim()
		.max(60, { error: "La marca no puede superar 60 caracteres" })
		.nullish()
		.transform((v) => v || null),
	imageUrl: z
		.string()
		.trim()
		.regex(/^\/uploads\/[\w.-]+$/, { error: "imageUrl debe ser una ruta /uploads/..." })
		.nullish()
		.transform((v) => v || null),
});

/** Editar: todos los campos opcionales (PATCH parcial). */
export const updateProductSchema = createProductSchema.partial();

export type CreateProductInput = z.infer<typeof createProductSchema>;
export type UpdateProductInput = z.infer<typeof updateProductSchema>;
