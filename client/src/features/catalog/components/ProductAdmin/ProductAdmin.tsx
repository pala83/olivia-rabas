import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useProducts } from "../../use-products";
import type { Product } from "../../catalog.types";
import { ProductAdminForm } from "./ProductAdminForm";
import { ProductAdminTable } from "./ProductAdminTable";

/** Lista + alta/edición + borrado de productos. */
export function ProductAdmin() {
	const { status, products, message, reload } = useProducts() as
		| { status: "ready"; products: Product[]; message?: undefined; reload: () => void }
		| { status: "loading"; products?: undefined; message?: undefined; reload: () => void }
		| { status: "error"; products?: undefined; message: string; reload: () => void };
	const [editing, setEditing] = useState<Product | null>(null);
	const [creating, setCreating] = useState(false);

	if (status === "loading") {
		return <p className="text-sm text-muted-foreground">Cargando productos…</p>;
	}
	if (status === "error") {
		return (
			<p role="alert" className="text-sm font-medium text-destructive">
				No se pudo cargar el catálogo: {message}
			</p>
		);
	}

	return (
		<div className="flex flex-col gap-4">
			<div className="flex items-center justify-between">
				<h2 className="m-0 font-serif text-[32px] leading-9">Productos</h2>
				<Button variant="primary-gradient" onClick={() => setCreating(true)}>
					Nuevo producto
				</Button>
			</div>
			{(creating || editing) && (
				<ProductAdminForm
					product={editing}
					onDone={() => {
						setCreating(false);
						setEditing(null);
						reload();
					}}
					onCancel={() => {
						setCreating(false);
						setEditing(null);
					}}
				/>
			)}
			<ProductAdminTable
				products={products}
				onEdit={setEditing}
				onDeleted={reload}
			/>
		</div>
	);
}
