import { NotFoundError, ValidationError } from "../../shared/types/shared.errors.ts";

/** El cuerpo del producto no cumple el esquema (nombre vacío, precio negativo, etc.). */
export class InvalidProductError extends ValidationError {
	override name = "InvalidProductError";
}

/** No existe un producto con ese id. */
export class ProductNotFoundError extends NotFoundError {
	override name = "ProductNotFoundError";

	constructor(id: string | number) {
		super(`Product ${id} not found`);
	}
}

/** El archivo subido no es una imagen válida o supera el tamaño máximo. */
export class InvalidProductImageError extends ValidationError {
	override name = "InvalidProductImageError";
}
