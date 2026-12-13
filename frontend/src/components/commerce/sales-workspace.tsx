"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { Receipt, RefreshCw, Boxes, CheckCircle2, AlertTriangle } from "lucide-react";

import { getSalesWorkspace, recordSale } from "@/app/dashboard/commerce-actions";
import type { SalesWorkspaceData } from "@/lib/commerce";
import { formatMoney, formatQuantity } from "@/lib/commerce";
import { SalesTable } from "./sales-table";

const inputClass = "w-full rounded-xl border border-indigo-200 bg-white/85 px-4 py-3 text-sm text-brand-dark outline-none focus:ring-2 focus:ring-indigo-400 disabled:opacity-60";

export function SalesWorkspace({
  initialData, initialError,
}: {
  initialData: SalesWorkspaceData;
  initialError: string | null;
}) {
  const [products, setProducts] = useState(initialData.products);
  const [sales, setSales] = useState(initialData.sales);
  const [productId, setProductId] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [price, setPrice] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(initialError);
  const [notice, setNotice] = useState<string | null>(null);
  const [mustRefresh, setMustRefresh] = useState(Boolean(initialError));
  const inFlight = useRef(false);

  const selected = products.find((product) => product.id === productId);
  const parsedQuantity = Number(quantity);
  const maxQuantity = Math.min(selected?.available_quantity ?? 0, 2147483647);
  const validQuantity =
    Number.isSafeInteger(parsedQuantity) && parsedQuantity >= 1 && parsedQuantity <= maxQuantity;
  const validPrice = price === "" || /^\d{1,10}(\.\d{1,2})?$/.test(price);
  const canSubmit = Boolean(selected && validQuantity && validPrice && !busy && !mustRefresh);
  const unitPrice = price === "" ? selected?.selling_price ?? "0" : price;

  function updateWorkspace(data: SalesWorkspaceData) {
    setProducts(data.products);
    setSales(data.sales);
    setMustRefresh(false);
  }

  async function refresh() {
    if (inFlight.current) return;
    inFlight.current = true;
    setBusy(true);
    setError(null);
    setNotice(null);

    try {
      const result = await getSalesWorkspace();
      if (!result.ok) {
        setError(result.error);
        setMustRefresh(true);
        return;
      }
      updateWorkspace(result.data);
      setNotice("Stock and sales history refreshed. Review the latest records before recording a sale.");
    } catch {
      setError("Could not refresh. Please try again.");
      setMustRefresh(true);
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSubmit || !selected || inFlight.current) return;
    inFlight.current = true;
    setBusy(true);
    setError(null);
    setNotice(null);

    try {
      const result = await recordSale({
        product_id: selected.id,
        quantity: parsedQuantity,
        ...(price !== "" ? { unit_price: price } : {}),
      });

      if (!result.ok) {
        setError(result.uncertain
          ? `${result.error} Sale outcome is uncertain. Refresh and check history before retrying.`
          : result.error);
        setMustRefresh(true);
        return;
      }

      const sale = result.data;
      setSales((previous) => [sale, ...previous.filter((item) => item.id !== sale.id)].slice(0, 100));
      setProducts((previous) => previous.map((product) =>
        product.id === sale.product_id
          ? { ...product, available_quantity: Math.max(0, product.available_quantity - sale.quantity) }
          : product
      ));
      setQuantity("1");
      setPrice("");
      setNotice(`Sale recorded: ${sale.quantity} × ${sale.product_name} • ${formatMoney(sale.total_revenue)} revenue.`);

      try {
        const refreshed = await getSalesWorkspace();
        if (refreshed.ok) {
          updateWorkspace(refreshed.data);
        } else {
          setError("Sale saved successfully, but stock refresh failed. Refresh before another sale.");
          setMustRefresh(true);
        }
      } catch {
        setError("Sale saved successfully, but stock refresh failed. Refresh before another sale.");
        setMustRefresh(true);
      }
    } catch {
      setError("Could not confirm the sale outcome. Refresh and check sales history before retrying.");
      setMustRefresh(true);
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  }

  return (
    <div className="space-y-6">
      {notice && (
        <div role="status" className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-800">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" /> {notice}
        </div>
      )}
      {error && (
        <div role="alert" className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" /> {error}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <section className="glass-card animate-fade-up p-6 sm:p-8">
          <div className="mb-6 flex items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-brand-dark">Record a sale</h2>
              <p className="mt-1 text-sm text-muted-foreground">Non-expired stock is deducted automatically, earliest expiry first.</p>
            </div>
            <Receipt className="h-7 w-7 shrink-0 text-brand" />
          </div>

          {products.length === 0 && !mustRefresh && (
            <div className="mb-4 rounded-xl border border-indigo-100 bg-indigo-50 p-4 text-sm">
              No active products. <Link href="/dashboard/inventory" className="font-bold text-brand underline">Add products in inventory.</Link>
            </div>
          )}

          <form onSubmit={submit} className="space-y-4">
            <div>
              <label htmlFor="sale-product" className="mb-2 block text-sm font-semibold">Product</label>
              <select
                id="sale-product" required value={productId} disabled={busy || mustRefresh}
                onChange={(event) => { setProductId(event.target.value); setPrice(""); setQuantity("1"); }}
                className={inputClass}
              >
                <option value="">Choose a product</option>
                {products.map((product) => (
                  <option value={product.id} key={product.id} disabled={product.available_quantity <= 0}>
                    {product.name} ({product.sku}) — {formatQuantity(product.available_quantity)} available
                  </option>
                ))}
              </select>
            </div>

            {selected && (
              <div className="flex flex-wrap gap-2 text-sm">
                <span className="rounded-lg bg-indigo-50 px-3 py-2 text-indigo-800">Available: <strong>{formatQuantity(selected.available_quantity)}</strong></span>
                <span className="rounded-lg bg-emerald-50 px-3 py-2 text-emerald-800">Listed price: <strong>{formatMoney(selected.selling_price)}</strong></span>
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="sale-quantity" className="mb-2 block text-sm font-semibold">Quantity</label>
                <input id="sale-quantity" className={inputClass} type="number" min="1" max={Math.max(1, maxQuantity)} step="1" required
                  value={quantity} onChange={(event) => setQuantity(event.target.value)} disabled={busy || mustRefresh || !selected} />
              </div>
              <div>
                <label htmlFor="sale-price" className="mb-2 block text-sm font-semibold">Actual unit price (optional)</label>
                <input id="sale-price" className={inputClass} type="number" min="0" max="9999999999.99" step="0.01"
                  placeholder={selected?.selling_price ?? "Listed price"} value={price}
                  onChange={(event) => setPrice(event.target.value)} disabled={busy || mustRefresh || !selected} />
              </div>
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Leave the price blank to use the listed price. Enter the actual discounted price only when appropriate.
            </p>
            {selected && maxQuantity === 0 && (
              <p className="text-sm text-red-700">No eligible stock remains for this product.</p>
            )}
            {selected && maxQuantity > 0 && quantity !== "" && !validQuantity && (
              <p className="text-sm text-red-700">Enter a whole quantity between 1 and {formatQuantity(maxQuantity)}.</p>
            )}
            {!validPrice && <p className="text-sm text-red-700">Enter a valid non-negative price with up to two decimal places.</p>}

            <button type="submit" disabled={!canSubmit} className="brand-gradient inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold disabled:cursor-not-allowed disabled:opacity-50">
              <Receipt className="h-4 w-4" /> {busy ? "Please wait..." : "Record sale"}
            </button>
          </form>
        </section>

        <aside className="glass-card animate-fade-up p-6 sm:p-8">
          <h2 className="text-lg font-bold text-brand-dark">Sale preview</h2>
          <p className="mt-1 text-sm text-muted-foreground">{selected ? selected.name : "Select a product to preview the sale."}</p>
          <p className="my-6 break-words text-3xl font-extrabold text-brand-dark">
            {selected && validQuantity && validPrice ? formatMoney(Number(unitPrice) * parsedQuantity) : "—"}
          </p>
          <p className="text-xs text-muted-foreground">Estimated revenue. Actual batch cost and gross profit are calculated by the backend when the sale is recorded.</p>
          <div className="mt-6 space-y-2 border-t border-indigo-100 pt-5">
            <p className="text-sm font-semibold text-brand-dark">Stock safety</p>
            <p className="text-sm text-muted-foreground">Expired stock is excluded. Overselling is rejected. Each sale is saved together with stock movement records.</p>
            <Link href="/dashboard/inventory" className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline">
              <Boxes className="h-4 w-4" /> Manage inventory
            </Link>
          </div>
        </aside>
      </div>

      <section className="glass-card animate-fade-up p-6 sm:p-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-brand-dark">Sales history</h2>
            <p className="mt-1 text-sm text-muted-foreground">Latest 100 sales • gross profit excludes operating expenses.</p>
          </div>
          <button type="button" onClick={refresh} disabled={busy} className="inline-flex items-center gap-2 rounded-xl border border-indigo-200 bg-white/80 px-4 py-2.5 text-sm font-semibold text-brand disabled:opacity-50">
            <RefreshCw className={`h-4 w-4 ${busy ? "animate-spin" : ""}`} /> Refresh
          </button>
        </div>
        {mustRefresh && error && sales.length === 0 ? (
          <p className="rounded-xl bg-white/65 p-4 text-sm text-muted-foreground">Sales history could not be loaded. Use Refresh to retry.</p>
        ) : <SalesTable sales={sales} />}
      </section>
    </div>
  );
}
