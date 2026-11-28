import { ButtonGroup, ButtonGroupText } from "@/components/ui/button-group";

type QuantityStepperProps = {
	quantity: number;
	/** Product text for screen readers, e.g. "Papas sin sal". */
	label: string;
};

/**
 * En el panel de comanda solo se muestra la cantidad: sumar y quitar
 * se hace desde las cards del menú.
 */
export function QuantityStepper({ quantity, label }: QuantityStepperProps) {
	return (
		<ButtonGroup className="flex-none">
			<ButtonGroupText
				aria-label={`Cantidad en la comanda: ${label}`}
				className="h-8 min-w-9 justify-center border-input bg-muted px-1.5 font-mono font-semibold"
			>
				<span
					key={quantity}
					className="inline-block animate-[kds-pop_0.3s_ease-out]"
				>
					{quantity}
				</span>
			</ButtonGroupText>
		</ButtonGroup>
	);
}
