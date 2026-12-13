import Link from "next/link";
import { Boxes, PackageCheck, IndianRupee, TrendingUp, AlertTriangle, Receipt, ArrowUpRight, Tag } from "lucide-react";

import type { DashboardWorkspaceData } from "@/lib/commerce";
import { formatDate, formatDay, formatMoney, formatQuantity } from "@/lib/commerce";
import { SalesTable } from "./sales-table";

export function DashboardAnalytics({ data }: { data: DashboardWorkspaceData }) {
  const { summary, recentSales } = data;
  const inventory = summary.inventory;
  const lastWeek = summary.last_7_days_sales;
  const nearExpiryProducts = new Set(summary.expiry_alerts.filter((alert) => alert.status === "NEAR_EXPIRY").map((alert) => alert.product_id)).size;
  const expiredProducts = new Set(summary.expiry_alerts.filter((alert) => alert.status === "EXPIRED").map((alert) => alert.product_id)).size;
  const peakRevenue = Math.max(1, ...summary.sales_trend.map((day) => Number(day.revenue)));

  const metrics = [
    { label: "Active products", value: formatQuantity(inventory.total_products), icon: Boxes, color: "bg-indigo-100 text-indigo-700", detail: `${formatQuantity(inventory.total_quantity)} total units` },
    { label: "Available units", value: formatQuantity(inventory.available_quantity), icon: PackageCheck, color: "bg-sky-100 text-sky-700", detail: `${formatMoney(inventory.available_stock_cost)} at cost` },
    { label: "7-day revenue", value: formatMoney(lastWeek.revenue), icon: IndianRupee, color: "bg-emerald-100 text-emerald-700", detail: `${formatQuantity(lastWeek.transactions)} sales recorded` },
    { label: "7-day gross profit", value: formatMoney(lastWeek.gross_profit), icon: TrendingUp, color: "bg-violet-100 text-violet-700", detail: `${formatQuantity(lastWeek.units_sold)} units sold` },
  ];

  const linkClass = "inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline";
  const tableHead = "bg-indigo-50 text-xs text-indigo-800";
  const tableCell = "px-4 py-3";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-bold text-brand-dark">Business overview</h2>
        <p className="text-xs text-muted-foreground">As of {formatDate(summary.as_of)} (IST)</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <div key={metric.label} className="glass-card animate-fade-up min-w-0 p-5">
            <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${metric.color}`}>
              <metric.icon className="h-5 w-5" />
            </div>
            <p className="text-sm font-medium text-muted-foreground">{metric.label}</p>
            <p className="mt-2 break-words text-2xl font-extrabold tracking-tight text-brand-dark">{metric.value}</p>
            <p className="mt-2 text-xs text-muted-foreground">{metric.detail}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-amber-200 bg-amber-50/90 p-5">
          <p className="text-sm font-semibold text-amber-900">Near expiry (0–7 days)</p>
          <p className="mt-2 text-2xl font-bold text-amber-900">{formatQuantity(inventory.near_expiry_quantity)} units</p>
          <p className="mt-1 text-xs text-amber-800">{nearExpiryProducts} products • {formatMoney(inventory.near_expiry_stock_cost)} at risk (cost)</p>
        </div>
        <div className="rounded-2xl border border-red-200 bg-red-50/90 p-5">
          <p className="text-sm font-semibold text-red-900">Expired stock</p>
          <p className="mt-2 text-2xl font-bold text-red-900">{formatQuantity(inventory.expired_quantity)} units</p>
          <p className="mt-1 text-xs text-red-800">{expiredProducts} products • {formatMoney(inventory.expired_stock_cost)} at cost</p>
        </div>
        <div className="rounded-2xl border border-indigo-200 bg-indigo-50/90 p-5">
          <p className="text-sm font-semibold text-indigo-900">Low stock products</p>
          <p className="mt-2 text-2xl font-bold text-indigo-900">{formatQuantity(inventory.low_stock_products)}</p>
          <p className="mt-1 text-xs text-indigo-800">At or below the configured reorder level</p>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <section className="glass-card min-w-0 p-6">
          <h3 className="text-lg font-bold text-brand-dark">Daily revenue</h3>
          <p className="mt-1 text-sm text-muted-foreground">Last seven calendar days, including today.</p>
          <div className="mt-6 overflow-x-auto">
            <div className="grid min-w-[510px] grid-cols-7 gap-3" role="img" aria-label={summary.sales_trend.map((day) => formatDay(day.date) + ": " + formatMoney(day.revenue)).join("; ")}>
              {summary.sales_trend.map((day) => (
                <div key={day.date} className="min-w-0 text-center">
                  <p className="mb-2 break-words text-xs font-semibold text-brand-dark">{formatMoney(day.revenue)}</p>
                  <div className="flex h-32 items-end justify-center rounded-lg bg-indigo-50/80">
                    <div className="w-3/5 rounded-t-lg bg-linear-to-t from-indigo-600 to-violet-400" style={{ height: `${Number(day.revenue) / peakRevenue * 100}%` }} />
                  </div>
                  <p className="mt-2 text-xs font-semibold">{formatDay(day.date)}</p>
                  <p className="mt-1 text-[11px] text-muted-foreground">{formatQuantity(day.units_sold)} units</p>
                </div>
              ))}
            </div>
          </div>
          {lastWeek.transactions === 0 && <p className="mt-4 text-sm text-muted-foreground">No sales recorded in the last seven days.</p>}
        </section>
        <section className="glass-card p-6">
          <h3 className="text-lg font-bold text-brand-dark">Sales today</h3>
          <p className="mt-4 text-sm text-muted-foreground">Revenue</p>
          <p className="mt-1 break-words text-3xl font-bold text-brand-dark">{formatMoney(summary.today_sales.revenue)}</p>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-white/70 p-4">
              <p className="text-xs text-muted-foreground">Transactions</p>
              <p className="mt-1 text-xl font-bold">{formatQuantity(summary.today_sales.transactions)}</p>
            </div>
            <div className="rounded-xl bg-white/70 p-4">
              <p className="text-xs text-muted-foreground">Units sold</p>
              <p className="mt-1 text-xl font-bold">{formatQuantity(summary.today_sales.units_sold)}</p>
            </div>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">Gross profit <strong className="ml-2 text-brand-dark">{formatMoney(summary.today_sales.gross_profit)}</strong></p>
          <Link href="/dashboard/sales" className="brand-gradient mt-5 inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-bold">
            <Receipt className="h-4 w-4" /> Record a sale
          </Link>
        </section>
      </div>

      <section className="glass-card p-6 sm:p-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h3 className="flex items-center gap-2 text-xl font-bold text-brand-dark"><AlertTriangle className="h-5 w-5 text-amber-600" /> Expiry alerts</h3>
          <Link href="/dashboard/inventory" className={linkClass}>Manage inventory <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
        {summary.expiry_alerts.length === 0 ? (
          <p className="rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800">No expired or near-expiry stock in active inventory.</p>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-indigo-100 bg-white/70">
            <table className="w-full min-w-[550px] text-left text-sm">
              <thead className={tableHead}><tr>{["Product / batch", "Quantity", "Expiry date", "Status"].map((label) => <th scope="col" key={label} className={tableCell}>{label}</th>)}</tr></thead>
              <tbody className="divide-y divide-indigo-50">
                {summary.expiry_alerts.map((alert) => (
                  <tr key={alert.batch_id}>
                    <td className={tableCell}><p className="font-semibold">{alert.product_name}</p><p className="text-xs text-muted-foreground">{alert.batch_number}</p></td>
                    <td className={tableCell}>{formatQuantity(alert.quantity)}</td>
                    <td className={tableCell}>{formatDate(alert.expiry_date)}</td>
                    <td className={tableCell}>
                      <span className={`inline-block rounded-lg px-3 py-1.5 text-xs font-semibold ${alert.status === "EXPIRED" ? "bg-red-100 text-red-800" : "bg-amber-100 text-amber-800"}`}>
                        {alert.status === "EXPIRED" ? `Expired ${Math.abs(alert.days_to_expiry)}d ago — do not sell` : alert.days_to_expiry === 0 ? "Expires today" : `${alert.days_to_expiry} days remaining`}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <div className="grid gap-5 lg:grid-cols-2">
        <section className="glass-card min-w-0 p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 text-lg font-bold"><Tag className="h-5 w-5 text-emerald-700" /> Smart discounts</h3>
            <Link href="/dashboard/sales" className={linkClass}>Go to sales <ArrowUpRight className="h-4 w-4" /></Link>
          </div>
          <p className="mb-4 text-sm text-muted-foreground">Advisory prices for the next eligible FEFO batch, never below its batch cost.</p>
          {summary.discount_recommendations.length === 0 && <p className="rounded-xl bg-white/70 p-4 text-sm text-muted-foreground">No eligible cost-protected discounts at present.</p>}
          <div className="space-y-3">
            {summary.discount_recommendations.map((item) => (
              <div key={item.batch_id} className="rounded-2xl border border-emerald-100 bg-white/75 p-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div><p className="font-bold text-brand-dark">{item.product_name}</p><p className="text-xs text-muted-foreground">Batch {item.batch_number} • {formatQuantity(item.batch_quantity)} units • {item.days_to_expiry}d left</p></div>
                  <span className="rounded-lg bg-emerald-100 px-2.5 py-1.5 text-xs font-semibold text-emerald-800">{Number(item.discount_percent).toLocaleString("en-IN")}% off</span>
                </div>
                <p className="mt-3 text-sm"><span className="text-muted-foreground line-through">{formatMoney(item.current_price)}</span><strong className="ml-3 text-xl text-emerald-800">{formatMoney(item.suggested_price)}</strong></p>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">Confirm the current FEFO batch and quantity before manually entering this price in Sales.</p>
              </div>
            ))}
          </div>
        </section>
        <section className="glass-card min-w-0 p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 text-lg font-bold"><Boxes className="h-5 w-5 text-brand" /> Restock recommendations</h3>
            <Link href="/dashboard/inventory" className={linkClass}>Manage stock <ArrowUpRight className="h-4 w-4" /></Link>
          </div>
          <p className="mb-4 text-sm text-muted-foreground">Based on reorder levels, available stock and recent sales.</p>
          {summary.restock_recommendations.length === 0 && <p className="rounded-xl bg-white/70 p-4 text-sm text-muted-foreground">No restock recommendations at present.</p>}
          <div className="space-y-3">
            {summary.restock_recommendations.map((item) => (
              <div key={item.product_id} className="rounded-2xl border border-indigo-100 bg-white/75 p-4">
                <p className="font-bold text-brand-dark">{item.product_name}</p>
                <div className="mt-2 flex flex-wrap gap-3 text-xs text-muted-foreground">
                  <span>Available: {formatQuantity(item.available_quantity)}</span>
                  <span>Reorder level: {formatQuantity(item.reorder_level)}</span>
                  <span>7-day estimate: {formatQuantity(item.estimated_next_7_days)}</span>
                </div>
                <p className="mt-3 font-bold text-brand">Suggested addition: {formatQuantity(item.suggested_restock_quantity)} units</p>
                <p className="mt-1 text-xs text-muted-foreground">{item.reason}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <details className="glass-card p-6">
        <summary className="cursor-pointer text-lg font-bold text-brand-dark">Demand estimates ({summary.demand_forecasts.length} products)</summary>
        <p className="my-4 text-sm text-muted-foreground">Rule-based baseline: the next seven days repeat the last seven calendar days of observed sales, including today. Not a trained ML forecast.</p>
        {summary.demand_forecasts.length === 0 ? <p className="text-sm text-muted-foreground">Add active products to view demand estimates.</p> : (
          <div className="overflow-x-auto rounded-xl border border-indigo-100 bg-white/70">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className={tableHead}><tr>{["Product", "Available", "Last 7 days", "Daily average", "Next 7 days estimate"].map((label) => <th scope="col" key={label} className={tableCell}>{label}</th>)}</tr></thead>
              <tbody className="divide-y divide-indigo-50">
                {summary.demand_forecasts.map((item) => (
                  <tr key={item.product_id}>
                    <td className={tableCell}><p className="font-semibold">{item.product_name}</p><p className="text-xs text-muted-foreground">{item.product_sku}</p></td>
                    <td className={tableCell}>{formatQuantity(item.available_quantity)}</td>
                    <td className={tableCell}>{formatQuantity(item.units_sold_last_7_days)}</td>
                    <td className={tableCell}>{item.average_daily_units}</td>
                    <td className={tableCell}>{item.has_recent_sales ? formatQuantity(item.estimated_next_7_days) + " units" : "No recent sales"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </details>

      <section className="glass-card p-6 sm:p-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-xl font-bold text-brand-dark">Recent sales</h3>
          <Link href="/dashboard/sales" className={linkClass}>View sales history <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
        <SalesTable sales={recentSales} />
      </section>
    </div>
  );
}
