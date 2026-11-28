/** Formatea centavos como "$ 10,50" (locale es-AR). */
export const formatPrice = (cents: number): string =>
	new Intl.NumberFormat("es-AR", {
		style: "currency",
		currency: "ARS",
		minimumFractionDigits: 2,
	}).format(cents / 100);
