import { requestJson } from "@/lib/http";
import type { Product, ProductInput } from "./catalog.types";

export const listProducts = () => requestJson<Product[]>("/api/products");

export const createProduct = (input: ProductInput) =>
	requestJson<Product>("/api/products", {
		method: "POST",
		body: JSON.stringify(input),
	});

export const updateProduct = (id: number, input: Partial<ProductInput>) =>
	requestJson<Product>(`/api/products/${id}`, {
		method: "PATCH",
		body: JSON.stringify(input),
	});

export const deleteProduct = (id: number) =>
	requestJson<{ id: number }>(`/api/products/${id}`, { method: "DELETE" });

export const uploadProductImage = (id: number, file: File) => {
	const form = new FormData();
	form.append("image", file);
	// En desarrollo, Vite corta la conexión en subidas multipart.
	// Apuntamos directo a la API para evitar el proxy.
	const baseUrl = import.meta.env.DEV
		? "http://localhost:3000"
		: "";
	return requestJson<Product>(`${baseUrl}/api/products/${id}/image`, {
		method: "POST",
		body: form,
	});
};
