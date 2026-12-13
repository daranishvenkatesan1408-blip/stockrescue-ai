import type { Sale } from "@/lib/commerce";
import { formatMoney, formatQuantity, formatTimestamp } from "@/lib/commerce";

export function SalesTable({ sales }: { sales: Sale[] }) {
  if (sales.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-indigo-200 bg-white/60 p-8 text-center">
        <p className="font-semibold text-brand-dark">No recorded sales yet</p>
        <p className="mt-2 text-sm text-muted-foreground">
          Completed sales will appear here with revenue, cost and gross profit.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-indigo-100 bg-white/70">
      <table className="w-full min-w-[760px] text-left text-sm">
        <thead className="bg-indigo-50 text-xs font-semibold text-indigo-800">
          <tr>
            {["Product", "Qty", "Unit price", "Revenue", "Cost", "Gross profit", "Sold at (IST)"].map((label) => (
              <th key={label} scope="col" className="px-4 py-3">{label}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-indigo-50">
          {sales.map((sale) => (
            <tr key={sale.id}>
              <td className="px-4 py-4">
                <p className="font-semibold text-brand-dark">{sale.product_name}</p>
                <p className="text-xs text-muted-foreground">{sale.product_sku}</p>
              </td>
              <td className="px-4 py-4 tabular-nums">{formatQuantity(sale.quantity)}</td>
              <td className="whitespace-nowrap px-4 py-4">{formatMoney(sale.unit_price)}</td>
              <td className="whitespace-nowrap px-4 py-4 font-medium">{formatMoney(sale.total_revenue)}</td>
              <td className="whitespace-nowrap px-4 py-4">{formatMoney(sale.total_cost)}</td>
              <td className={`whitespace-nowrap px-4 py-4 font-semibold ${Number(sale.gross_profit) < 0 ? "text-red-700" : "text-emerald-700"}`}>
                {formatMoney(sale.gross_profit)}
              </td>
              <td className="whitespace-nowrap px-4 py-4 text-xs text-muted-foreground">
                {formatTimestamp(sale.sold_at)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
