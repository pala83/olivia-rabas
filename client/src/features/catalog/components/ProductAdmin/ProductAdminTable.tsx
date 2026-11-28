import { Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { deleteProduct } from "../../catalog.api";
import type { Product } from "../../catalog.types";
import { formatPrice } from "../../price";

type Props = {
	products: Product[];
	onEdit: (product: Product) => void;
	onDeleted: () => void;
};

export function ProductAdminTable({ products, onEdit, onDeleted }: Props) {
	const remove = async (product: Product) => {
		if (!window.confirm(`¿Eliminar "${product.name}"?`)) return;
		await deleteProduct(product.id);
		onDeleted();
	};

	return (
		<div className="overflow-x-auto rounded-xl border border-border bg-card">
			<table className="w-full min-w-[500px] text-sm">
				<thead className="bg-muted/60 text-left">
					<tr>
						<th className="px-3 py-2 font-medium">Producto</th>
						<th className="px-3 py-2 font-medium">Categoría</th>
						<th className="px-3 py-2 font-medium">Precio</th>
						<th className="px-3 py-2 font-medium">Imagen</th>
						<th className="px-3 py-2 font-medium text-right">Acciones</th>
					</tr>
				</thead>
				<tbody>
					{products.map((product) => (
						<tr key={product.id} className="border-t border-border">
							<td className="px-3 py-2 font-medium">{product.name}</td>
							<td className="px-3 py-2">
								{product.category === "FOOD" ? "Comida" : "Bebida"}
							</td>
							<td className="px-3 py-2 font-mono">{formatPrice(product.priceCents)}</td>
							<td className="px-3 py-2">
								{product.imageUrl ? (
									<img
										src={product.imageUrl}
										alt=""
										className="size-8 rounded object-cover border border-border"
									/>
								) : (
									<span className="text-muted-foreground">SVG por defecto</span>
								)}
							</td>
							<td className="px-3 py-2">
								<div className="flex justify-end gap-1">
									<Button
										variant="ghost"
										size="icon-sm"
										aria-label={`Editar ${product.name}`}
										onClick={() => onEdit(product)}
									>
										<Pencil />
									</Button>
									<Button
										variant="ghost"
										size="icon-sm"
										aria-label={`Eliminar ${product.name}`}
										onClick={() => remove(product)}
									>
										<Trash2 />
									</Button>
								</div>
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}
