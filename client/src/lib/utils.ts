export { cn } from "cn";

/** Formatea un precio entero (pesos) como "$ 4.500". */
export const formatPrice = (price: number): string =>
	new Intl.NumberFormat("es-AR", {
		style: "currency",
		currency: "ARS",
		maximumFractionDigits: 0,
	}).format(price);
