import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
	createProduct,
	updateProduct,
	uploadProductImage,
} from "../../catalog.api";
import type { Product } from "../../catalog.types";
import { formatPrice } from "../../price";

type Props = {
	product: Product | null;
	onDone: () => void;
	onCancel: () => void;
};

export function ProductAdminForm({ product, onDone, onCancel }: Props) {
	const [name, setName] = useState(product?.name ?? "");
	const [category, setCategory] = useState<"FOOD" | "DRINK">(
		product?.category ?? "FOOD",
	);
	const [price, setPrice] = useState(
		product ? (product.priceCents / 100).toFixed(2) : "",
	);
	const [containsAlcohol, setContainsAlcohol] = useState(
		product?.containsAlcohol === true,
	);
	const [brand, setBrand] = useState(product?.brand ?? "");
	const [file, setFile] = useState<File | null>(null);
	const [preview, setPreview] = useState<string | null>(product?.imageUrl ?? null);
	const [error, setError] = useState("");
	const [saving, setSaving] = useState(false);
	const fileRef = useRef<HTMLInputElement>(null);

	const onFile = (next: File | null) => {
		setFile(next);
		if (next) setPreview(URL.createObjectURL(next));
	};

	const submit = async (event: React.FormEvent) => {
		event.preventDefault();
		setError("");
		setSaving(true);
		try {
			const priceCents = Math.round(Number.parseFloat(price.replace(",", ".")) * 100);
			if (!Number.isFinite(priceCents) || priceCents < 0) {
				throw new Error("Precio inválido");
			}
			const input = {
				name: name.trim(),
				category,
				priceCents,
				containsAlcohol: category === "DRINK" ? containsAlcohol : null,
				brand: category === "DRINK" ? brand.trim() || null : null,
			};
			const saved = product
				? await updateProduct(product.id, input)
				: await createProduct(input);
			if (file) await uploadProductImage(saved.id, file);
			onDone();
		} catch (reason) {
			setError((reason as Error).message);
		} finally {
			setSaving(false);
		}
	};

	return (
		<form
			onSubmit={submit}
			className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4 shadow-sm"
		>
			<h3 className="m-0 font-serif text-[24px]">
				{product ? `Editar ${product.name}` : "Nuevo producto"}
			</h3>
			<div className="grid gap-3 sm:grid-cols-2">
				<div className="flex flex-col gap-1.5">
					<Label htmlFor="admin-name">Nombre</Label>
					<Input
						id="admin-name"
						value={name}
						onChange={(e) => setName(e.target.value)}
						required
					/>
				</div>
				<div className="flex flex-col gap-1.5">
					<Label htmlFor="admin-price">Precio (ARS)</Label>
					<Input
						id="admin-price"
						inputMode="decimal"
						placeholder="4500.00"
						value={price}
						onChange={(e) => setPrice(e.target.value)}
						required
					/>
				</div>
				<div className="flex flex-col gap-1.5">
					<Label htmlFor="admin-category">Categoría</Label>
					<select
						id="admin-category"
						value={category}
						onChange={(e) => setCategory(e.target.value as "FOOD" | "DRINK")}
						className="h-9 rounded-lg border border-input bg-transparent px-2.5 text-sm"
					>
						<option value="FOOD">Comida</option>
						<option value="DRINK">Bebida</option>
					</select>
				</div>
				{category === "DRINK" && (
					<div className="flex flex-col gap-1.5">
						<Label htmlFor="admin-brand">Marca</Label>
						<Input
							id="admin-brand"
							value={brand}
							onChange={(e) => setBrand(e.target.value)}
						/>
					</div>
				)}
			</div>
			{category === "DRINK" && (
				<label className="flex items-center gap-2 text-sm">
					<input
						type="checkbox"
						checked={containsAlcohol}
						onChange={(e) => setContainsAlcohol(e.target.checked)}
					/>
					Contiene alcohol
				</label>
			)}
			<div className="flex items-center gap-3">
				<Button type="button" variant="outline" onClick={() => fileRef.current?.click()}>
					Subir imagen
				</Button>
				<input
					ref={fileRef}
					type="file"
					accept="image/png,image/jpeg,image/webp,image/svg+xml"
					className="hidden"
					onChange={(e) => onFile(e.target.files?.[0] ?? null)}
				/>
				{preview && (
					<img
						src={preview}
						alt="Vista previa"
						className="size-14 rounded-md border border-border object-cover"
					/>
				)}
				{product?.imageUrl && !file && (
					<Button
						type="button"
						variant="ghost"
						size="sm"
						onClick={() => {
							setFile(null);
							setPreview(null);
							if (fileRef.current) fileRef.current.value = "";
						}}
					>
						Quitar imagen
					</Button>
				)}
			</div>
			{error && (
				<p role="alert" className="m-0 text-sm font-medium text-destructive">
					{error}
				</p>
			)}
			<div className="flex justify-end gap-2">
				<Button type="button" variant="outline" onClick={onCancel}>
					Cancelar
				</Button>
				<Button type="submit" variant="primary-gradient" disabled={saving}>
					{saving ? "Guardando…" : "Guardar"}
				</Button>
			</div>
		</form>
	);
}
