import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const PRODUCT_CATEGORIES = ["FOOD", "DRINK"] as const;

export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number];

export const producto = sqliteTable("PRODUCTO", {
	id: integer().primaryKey({ autoIncrement: true }),
	name: text().notNull(),
	category: text({ enum: PRODUCT_CATEGORIES }).notNull(),
	/** Set only for DRINK products; null for FOOD. */
	containsAlcohol: integer("contains_alcohol", { mode: "boolean" }),
	/** Set only for DRINK products; null for FOOD. */
	brand: text(),
	/** Precio en centavos (entero). Evita errores de redondeo de float en SQLite. */
	priceCents: integer("price_cents").notNull().default(0),
	/** Ruta pública de la imagen subida (`/uploads/...`); null = usar la ilustración SVG por defecto. */
	imageUrl: text("image_url"),
});

export type Product = typeof producto.$inferSelect;
