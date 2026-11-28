import { Minus, Plus } from "lucide-react";
import { NoSaltIcon } from "@/components/icons/NoSaltIcon";
import { SaltIcon } from "@/components/icons/SaltIcon";
import { buttonVariants } from "@/components/ui/button";
import { useOrderDraftContext } from "@/contexts/order-draft/use-order-draft-context";
import { lineKey } from "@/features/order-draft/use-order-draft";
import { cn } from "@/lib/utils";
import type { Product } from "../../catalog.types";

type SaltVariantButtonProps = {
	product: Product;
	withSalt: boolean;
};

/** "Con sal" / "Sin sal": adds one portion; when loaded, gold border and a dark count. */
export function SaltVariantButton({
	product,
	withSalt,
}: SaltVariantButtonProps) {
	const { add, decrement, quantityOf } = useOrderDraftContext();
	const key = lineKey(product.id, withSalt);
	const quantity = quantityOf(key);
	const label = withSalt ? "Con sal" : "Sin sal";
	const Icon = withSalt ? SaltIcon : NoSaltIcon;

	return (
		<div
			role="button"
			tabIndex={0}
			aria-label={`Sumar ${product.name} ${label.toLowerCase()}. En la comanda: ${quantity}`}
			onClick={() => add(product, withSalt)}
			onKeyDown={(e) => {
				if (e.key === "Enter" || e.key === " ") {
					e.preventDefault();
					add(product, withSalt);
				}
			}}
			className={cn(
				buttonVariants({ variant: "outline", size: "lg" }),
				"min-w-0 flex-1 cursor-pointer select-none px-3",
				quantity > 0 && "border-primary bg-[#FFF4D6]",
			)}
		>
			<Icon />
			{label}
			{quantity > 0 && (
				<span className="ml-1 flex items-center gap-1">
					<button
						type="button"
						aria-label={`Quitar uno: ${product.name} ${label.toLowerCase()}`}
						onClick={(event) => {
							event.stopPropagation();
							decrement(key);
						}}
						className="flex size-6 items-center justify-center rounded-md border border-border bg-card"
					>
						<Minus className="size-3" strokeWidth={2.4} />
					</button>
					<span
						key={quantity}
						aria-hidden="true"
						className="inline-flex min-w-5 animate-[kds-pop_0.3s_ease-out] items-center justify-center rounded-md bg-foreground px-1.5 font-mono text-xs leading-[18px] font-semibold text-[#FFF8EE]"
					>
						{quantity}
					</span>
					<button
						type="button"
						aria-label={`Sumar uno: ${product.name} ${label.toLowerCase()}`}
						onClick={(event) => {
							event.stopPropagation();
							add(product, withSalt);
						}}
						className="flex size-6 items-center justify-center rounded-md bg-primary text-primary-foreground"
					>
						<Plus className="size-3" strokeWidth={2.4} />
					</button>
				</span>
			)}
		</div>
	);
}
