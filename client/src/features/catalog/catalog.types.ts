/** Mirrors `Product` from the API (`GET /api/products`). */
export type ProductCategory = "FOOD" | "DRINK";

export type Product = {
	id: number;
	name: string;
	category: ProductCategory;
	containsAlcohol: boolean | null;
	brand: string | null;
	/** Precio en centavos (entero). */
	priceCents: number;
	/** Ruta pública `/uploads/...` o null (usar ilustración SVG). */
	imageUrl: string | null;
};

export type ProductInput = {
	name: string;
	category: ProductCategory;
	priceCents: number;
	containsAlcohol?: boolean | null;
	brand?: string | null;
};
