import type { Database } from "../db/client.ts";
import { corsHeaders, json, withErrorHandling } from "../shared/http.ts";
import { createProductoService } from "./producto.service.ts";
import { InvalidProductImageError } from "./types/producto.errors.ts";

const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED_MIME = ["image/png", "image/jpeg", "image/webp", "image/svg+xml"];

export const productoController = (db: Database) => {
	const service = createProductoService({ db });

	return {
		"/api/products": {
			GET: withErrorHandling(async () => json(await service.list())),
			POST: withErrorHandling(async (request: Request) =>
				json(await service.create(await request.text()), 201),
			),
		},
		"/api/products/:id": {
			GET: withErrorHandling(async (request: Bun.BunRequest<"/api/products/:id">) =>
				json(await service.get(request.params.id)),
			),
			PATCH: withErrorHandling(async (request: Bun.BunRequest<"/api/products/:id">) =>
				json(await service.update(request.params.id, await request.text())),
			),
			DELETE: withErrorHandling(async (request: Bun.BunRequest<"/api/products/:id">) =>
				json(await service.remove(request.params.id)),
			),
		},
		"/api/products/:id/image": {
			OPTIONS: () => new Response(null, { headers: corsHeaders }),
			POST: withErrorHandling(async (request: Bun.BunRequest<"/api/products/:id/image">) => {
				try {
					console.log("Content-Type:", request.headers.get("content-type"));
					const contentType = request.headers.get("content-type") ?? "";
				const boundaryMatch = contentType.match(/boundary=(?:"([^"]+)"|([^;]+))/);
				if (!boundaryMatch) throw new InvalidProductImageError("Falta el boundary de multipart");
				if (!request.body) throw new InvalidProductImageError("Falta el cuerpo de la petición");
				
				// Bun recomienda usar readableStreamToFormData en lugar de request.formData()
				const form = await Bun.readableStreamToFormData(request.body, boundaryMatch[1] || boundaryMatch[2]);
				const file = form.get("image");
				if (!(file instanceof File)) throw new InvalidProductImageError("Falta el archivo 'image'");
				if (file.size > MAX_IMAGE_BYTES) throw new InvalidProductImageError("La imagen supera 5 MB");
				if (!ALLOWED_MIME.includes(file.type)) throw new InvalidProductImageError("Formato de imagen no permitido");
					return json(await service.setImage(request.params.id, file));
				} catch (error) {
					console.error("Error en subida de imagen:", error);
					throw error;
				}
			}),
		},
	};
};
