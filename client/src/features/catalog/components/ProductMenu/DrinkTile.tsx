import { Minus, Plus } from "lucide-react";
import { useOrderDraftContext } from "@/contexts/order-draft/use-order-draft-context";
import { formatPrice } from "@/features/catalog/price";
import { lineKey } from "@/features/order-draft/use-order-draft";
import { cn } from "@/lib/utils";
import type { Product } from "../../catalog.types";
import { productArt, productArtBackground } from "../../product-art";

/** El tile suma; los botones −/+ ajustan. */
export function DrinkTile({ product }: { product: Product }) {
	const { add, decrement, quantityOf } = useOrderDraftContext();
	const key = lineKey(product.id, null);
	const quantity = quantityOf(key);
	const art = product.imageUrl ?? productArt(product.name);
	const loaded = quantity > 0;

	return (
		<div
			role="button"
			tabIndex={0}
			aria-label={`Sumar ${product.name}. En la comanda: ${quantity}`}
			onClick={() => add(product, null)}
			onKeyDown={(e) => {
				if (e.key === "Enter" || e.key === " ") {
					e.preventDefault();
					add(product, null);
				}
			}}
			className={cn(
				"lift relative flex min-h-20 min-w-0 cursor-pointer select-none items-center gap-3 rounded-xl border p-3 text-left text-foreground active:scale-97",
				loaded
					? "border-primary bg-[#FFF4D6] shadow-[0_0_0_3px_rgb(242_165_26/0.35)]"
					: "border-border bg-card shadow-sm",
			)}
		>
			<span
				aria-hidden="true"
				className={cn(
					"flex size-14 flex-none items-center justify-center overflow-hidden rounded-[10px]",
					!product.imageUrl && productArtBackground(true, product.containsAlcohol),
				)}
			>
				{art && (
					<img
						src={art}
						alt=""
						width={48}
						height={48}
						className={cn(
							"block",
							product.imageUrl
								? "size-full object-cover"
								: "size-12",
						)}
					/>
				)}
			</span>
			<span className="flex min-w-0 flex-auto flex-col items-start">
				<span className="text-base leading-5 font-semibold">{product.name}</span>
				<span className="font-mono text-sm text-muted-foreground">
					{formatPrice(product.priceCents)}
				</span>
			</span>
			{loaded ? (
				<span className="flex items-center gap-1">
					<button
						type="button"
						aria-label={`Quitar uno: ${product.name}`}
						onClick={(event) => {
							event.stopPropagation();
							decrement(key);
						}}
						className="flex size-7 items-center justify-center rounded-md border border-border bg-card"
					>
						<Minus className="size-3.5" strokeWidth={2.4} />
					</button>
					<button
						type="button"
						aria-label={`Sumar uno: ${product.name}`}
						onClick={(event) => {
							event.stopPropagation();
							add(product, null);
						}}
						className="flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground"
					>
						<Plus className="size-3.5" strokeWidth={2.4} />
					</button>
				</span>
			) : (
				<span
					aria-hidden="true"
					className="flex size-8 flex-none items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-xs"
				>
					<Plus className="size-4" strokeWidth={2.4} />
				</span>
			)}
			{loaded && (
				<span
					key={quantity}
					aria-hidden="true"
					className="absolute -top-2 -right-2 inline-flex h-6 min-w-6 animate-[kds-pop_0.3s_ease-out] items-center justify-center rounded-lg border-2 border-background bg-foreground px-1.5 font-mono text-xs font-semibold text-[#FFF8EE]"
				>
					{quantity}
				</span>
			)}
		</div>
	);
}
