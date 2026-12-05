import { NotFoundError, ValidationError } from "./types/shared.errors.ts";

const allowedOrigin =
	Bun.env.CORS_ORIGIN ??
	(Bun.env.NODE_ENV === "production" ? "" : "*");

export const corsHeaders: Record<string, string> = {
	...(allowedOrigin ? { "Access-Control-Allow-Origin": allowedOrigin } : {}),
	"Access-Control-Allow-Methods": "GET, POST, PATCH, DELETE, OPTIONS",
	"Access-Control-Allow-Headers": "Content-Type",
};

export const json = (data: unknown, status = 200): Response =>
	Response.json(data, { status, headers: corsHeaders });

export const withErrorHandling =
	<Args extends unknown[]>(handler: (...args: Args) => Promise<Response>) =>
	async (...args: Args): Promise<Response> => {
		try {
			return await handler(...args);
		} catch (error) {
			if (error instanceof ValidationError)
				return json({ error: error.message }, 400);
			if (error instanceof NotFoundError)
				return json({ error: error.message }, 404);
			console.error(error);
			return json({ error: "Internal server error" }, 500);
		}
	};
