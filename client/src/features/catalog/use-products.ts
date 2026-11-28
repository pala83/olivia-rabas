import { useCallback, useEffect, useState } from "react";
import { listProducts } from "./catalog.api";
import type { Product } from "./catalog.types";

type ProductsState =
	| { status: "loading" }
	| { status: "error"; message: string }
	| { status: "ready"; products: Product[] };

/** Carga el catálogo y permite recargarlo (el admin lo hace tras cada cambio). */
export const useProducts = (): ProductsState & { reload: () => void } => {
	const [state, setState] = useState<ProductsState>({ status: "loading" });

	const load = useCallback(() => {
		let active = true;
		setState({ status: "loading" });
		listProducts()
			.then((products) => {
				if (active) setState({ status: "ready", products });
			})
			.catch((error: Error) => {
				if (active) setState({ status: "error", message: error.message });
			});
		return () => {
			active = false;
		};
	}, []);

	useEffect(load, [load]);

	return { ...state, reload: load };
};
