import { AppHeader } from "@/components/AppHeader/AppHeader";
import { ConnectionStatus } from "@/components/ConnectionStatus";
import { OrdersErrorAlert } from "@/components/OrdersErrorAlert";
import { CashierChip } from "@/layouts/ReceptionLayout/CashierChip";
import { ProductAdmin } from "@/features/catalog/components/ProductAdmin/ProductAdmin";

/** Ruta "/admin": alta, edición y baja de productos del menú. */
export function AdminPage() {
	return (
		<div className="tx-papel flex h-dvh flex-col overflow-hidden">
			<AppHeader
				actions={
					<>
						<ConnectionStatus />
						<CashierChip />
					</>
				}
			/>
			<OrdersErrorAlert />
			<main className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto p-6">
				<ProductAdmin />
			</main>
		</div>
	);
}
