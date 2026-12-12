"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";

import {
  AlertTriangle,
  Archive,
  Boxes,
  CalendarClock,
  CheckCircle2,
  History,
  Package,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  X,
  ArrowLeftRight,
} from "lucide-react";

import {
  adjustInventoryBatch,
  archiveInventoryProduct,
  createInventoryBatch,
  getInventoryBatches,
  getInventoryMovements,
  getInventoryWorkspace,
  saveInventoryProduct,
  updateInventoryBatch,
  type InventoryBatch,
  type Product,
  type StockMovement,
  type ExpiryStatus,
} from "@/app/dashboard/inventory/actions";

const primaryButton =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50";

const secondaryButton =
  "inline-flex items-center justify-center gap-2 rounded-xl border border-indigo-200 bg-white/80 px-3 py-2.5 text-sm font-semibold text-brand transition hover:bg-indigo-50 disabled:cursor-not-allowed disabled:opacity-50";

const inputClass =
  "w-full rounded-xl border border-indigo-200 bg-white/85 px-3 py-3 text-sm text-brand-dark outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 disabled:opacity-60";

const statusStyles: Record<
  ExpiryStatus,
  { label: string; className: string }
> = {
  EXPIRED: {
    label: "Expired",
    className: "bg-red-100 text-red-700",
  },
  NEAR_EXPIRY: {
    label: "Near expiry",
    className: "bg-amber-100 text-amber-800",
  },
  SAFE: {
    label: "Safe stock",
    className: "bg-emerald-100 text-emerald-700",
  },
  NON_PERISHABLE: {
    label: "Non-perishable",
    className: "bg-blue-100 text-blue-700",
  },
  EMPTY: {
    label: "Empty batch",
    className: "bg-slate-100 text-slate-700",
  },
};

type Editor =
  | { kind: "product"; product?: Product }
  | {
      kind: "batch";
      productId: string;
      batch?: InventoryBatch;
    }
  | {
      kind: "adjustment";
      productId: string;
      batch: InventoryBatch;
    };

type Notice = {
  kind: "success" | "error" | "warning";
  message: string;
};

type Filter =
  | "active"
  | "expired"
  | "near"
  | "low"
  | "safe"
  | "archived"
  | "all";

function money(value: string | number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
  }).format(Number(value));
}

function todayIST() {
  return new Date(
    Date.now() + 330 * 60 * 1000
  ).toISOString().slice(0, 10);
}

function movementDate(value: string) {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(new Date(value));
}

function Badge({
  children,
  className,
}: {
  children: ReactNode;
  className: string;
}) {
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${className}`}
    >
      {children}
    </span>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="block space-y-2">
      <span className="text-sm font-semibold text-brand-dark">
        {label}
      </span>
      {children}
    </label>
  );
}

function NoticeBox({ notice }: { notice: Notice }) {
  const className =
    notice.kind === "success"
      ? "border-emerald-200 bg-emerald-50 text-emerald-800"
      : notice.kind === "warning"
        ? "border-amber-200 bg-amber-50 text-amber-800"
        : "border-red-200 bg-red-50 text-red-800";

  return (
    <div
      role={notice.kind === "error" ? "alert" : "status"}
      className={`rounded-xl border p-4 text-sm font-medium ${className}`}
    >
      {notice.message}
    </div>
  );
}

function InventoryEditor({
  editor,
  busy,
  notice,
  onClose,
  onSubmit,
}: {
  editor: Editor;
  busy: boolean;
  notice: Notice | null;
  onClose: () => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (dialog && !dialog.open) {
      dialog.showModal();
    }

    return () => {
      dialog?.close();
    };
  }, []);

  const product =
    editor.kind === "product" ? editor.product : undefined;

  const batch =
    editor.kind === "batch" ? editor.batch : undefined;

  const title =
    editor.kind === "product"
      ? product
        ? "Edit product"
        : "Add new product"
      : editor.kind === "batch"
        ? batch
          ? "Edit inventory batch"
          : "Receive new batch"
        : "Adjust stock";

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="inventory-editor-title"
      onCancel={(event) => {
        event.preventDefault();

        if (!busy) onClose();
      }}
      className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-3xl border border-white bg-aurora-pearl p-0 text-brand-dark shadow-2xl backdrop:bg-indigo-950/45"
    >
      <div className="p-5 sm:p-7">
        <div className="mb-6 flex items-center justify-between gap-3">
          <h2
            id="inventory-editor-title"
            className="text-xl font-bold"
          >
            {title}
          </h2>

          <button
            type="button"
            aria-label="Close form"
            disabled={busy}
            onClick={onClose}
            className="rounded-xl bg-white p-2 hover:bg-indigo-100 disabled:opacity-50"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {notice && <NoticeBox notice={notice} />}

        <form
          onSubmit={onSubmit}
          className="mt-4 space-y-4"
        >
          <fieldset disabled={busy} className="space-y-4">
            {editor.kind === "product" && (
              <>
                <Field label="Product name">
                  <input
                    name="name"
                    required
                    maxLength={150}
                    placeholder="e.g. Fresh Milk"
                    defaultValue={product?.name}
                    className={inputClass}
                  />
                </Field>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="SKU">
                    <input
                      name="sku"
                      required
                      maxLength={60}
                      placeholder="MILK-001"
                      defaultValue={product?.sku}
                      className={inputClass}
                    />
                  </Field>

                  <Field label="Category">
                    <input
                      name="category"
                      required
                      maxLength={100}
                      placeholder="Dairy"
                      defaultValue={product?.category}
                      className={inputClass}
                    />
                  </Field>

                  <Field label="Unit">
                    <input
                      name="unit"
                      required
                      maxLength={30}
                      placeholder="Packet / Bottle / Piece"
                      defaultValue={product?.unit}
                      className={inputClass}
                    />
                  </Field>

                  <Field label="Selling price (₹)">
                    <input
                      name="selling_price"
                      type="number"
                      min="0"
                      max="9999999999.99"
                      step="0.01"
                      required
                      defaultValue={
                        product?.selling_price
                      }
                      className={inputClass}
                    />
                  </Field>
                </div>

                <Field label="Reorder level">
                  <input
                    name="reorder_level"
                    type="number"
                    required
                    min="0"
                    max="2147483647"
                    step="1"
                    defaultValue={
                      product?.reorder_level ?? 0
                    }
                    className={inputClass}
                  />
                </Field>

                <p className="text-xs text-muted-foreground">
                  Low-stock alerts appear when available stock
                  is at or below the reorder level.
                </p>
              </>
            )}

            {editor.kind === "batch" && (
              <>
                <Field label="Batch number">
                  <input
                    name="batch_number"
                    required
                    maxLength={80}
                    placeholder="BATCH-001"
                    defaultValue={batch?.batch_number}
                    className={inputClass}
                  />
                </Field>

                <div className="grid gap-4 sm:grid-cols-2">
                  {!batch && (
                    <Field label="Received quantity">
                      <input
                        name="quantity"
                        type="number"
                        required
                        min="0"
                        max="2147483647"
                        step="1"
                        defaultValue={1}
                        className={inputClass}
                      />
                    </Field>
                  )}

                  <Field label="Cost price per unit (₹)">
                    <input
                      name="cost_price"
                      type="number"
                      min="0"
                      max="9999999999.99"
                      step="0.01"
                      required
                      defaultValue={batch?.cost_price}
                      className={inputClass}
                    />
                  </Field>

                  <Field label="Received date">
                    <input
                      name="received_date"
                      type="date"
                      required
                      defaultValue={
                        batch?.received_date ?? todayIST()
                      }
                      className={inputClass}
                    />
                  </Field>

                  <Field label="Expiry date (optional)">
                    <input
                      name="expiry_date"
                      type="date"
                      defaultValue={batch?.expiry_date ?? ""}
                      className={inputClass}
                    />
                  </Field>
                </div>

                <p className="text-xs text-muted-foreground">
                  Leave expiry date empty for non-perishable
                  inventory.
                  {batch &&
                    " Use the stock adjustment action to change quantity."}
                </p>
              </>
            )}

            {editor.kind === "adjustment" && (
              <>
                <div className="rounded-2xl bg-indigo-100 p-4">
                  <p className="text-xs font-semibold text-indigo-700">
                    {editor.batch.batch_number}
                  </p>

                  <p className="mt-1 text-2xl font-bold">
                    {editor.batch.quantity} in stock
                  </p>
                </div>

                <Field label="Quantity change">
                  <input
                    name="quantity_change"
                    type="number"
                    required
                    min="-2147483647"
                    max="2147483647"
                    step="1"
                    placeholder="e.g. -5 or 10"
                    className={inputClass}
                  />
                </Field>

                <p className="text-xs text-muted-foreground">
                  Enter a positive number to add stock, or a
                  negative number to remove stock.
                </p>

                <Field label="Reason for adjustment">
                  <textarea
                    name="reason"
                    required
                    maxLength={255}
                    rows={3}
                    placeholder="e.g. Damaged inventory"
                    className={inputClass}
                  />
                </Field>
              </>
            )}
          </fieldset>

          <div className="flex flex-wrap justify-end gap-3 pt-3">
            <button
              type="button"
              disabled={busy}
              onClick={onClose}
              className={secondaryButton}
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={busy}
              className={primaryButton}
            >
              {busy ? "Saving..." : "Save changes"}
            </button>
          </div>
        </form>
      </div>
    </dialog>
  );
}

export function InventoryWorkspace({
  initialProducts,
  initialError,
}: {
  initialProducts: Product[];
  initialError: string | null;
}) {
  const [products, setProducts] =
    useState(initialProducts);

  const [hasLoaded, setHasLoaded] =
    useState(initialError === null);

  const [batches, setBatches] =
    useState<InventoryBatch[]>([]);

  const [selectedId, setSelectedId] =
    useState<string | null>(null);

  const [search, setSearch] = useState("");

  const [filter, setFilter] =
    useState<Filter>("active");

  const [editor, setEditor] =
    useState<Editor | null>(null);

  const [busy, setBusy] = useState(false);
  const busyRef = useRef(false);

  const [notice, setNotice] = useState<Notice | null>(
    initialError
      ? { kind: "error", message: initialError }
      : null
  );

  const [history, setHistory] = useState<{
    batchId: string;
    batchNumber: string;
    movements: StockMovement[];
  } | null>(null);

  const selectedProduct = products.find(
    (product) => product.id === selectedId
  );

  const activeProducts = products.filter(
    (product) => product.is_active
  );

  const metrics = [
    {
      label: "Active products",
      value: activeProducts.length,
      icon: Boxes,
      color: "bg-indigo-100 text-indigo-700",
    },
    {
      label: "Near-expiry products",
      value: activeProducts.filter(
        (p) => p.near_expiry_quantity > 0
      ).length,
      icon: CalendarClock,
      color: "bg-amber-100 text-amber-700",
    },
    {
      label: "Products with expired stock",
      value: activeProducts.filter(
        (p) => p.expired_quantity > 0
      ).length,
      icon: AlertTriangle,
      color: "bg-red-100 text-red-700",
    },
    {
      label: "Low-stock products",
      value: activeProducts.filter(
        (p) => p.low_stock
      ).length,
      icon: Package,
      color: "bg-violet-100 text-violet-700",
    },
  ];

  const visibleProducts = products.filter((product) => {
    const query = search.trim().toLowerCase();

    const matchesSearch = [
      product.name,
      product.sku,
      product.category,
    ].some((value) =>
      value.toLowerCase().includes(query)
    );

    if (!matchesSearch) return false;

    if (filter === "all") return true;

    if (filter === "archived") {
      return !product.is_active;
    }

    if (!product.is_active) return false;

    switch (filter) {
      case "expired":
        return product.expired_quantity > 0;
      case "near":
        return product.near_expiry_quantity > 0;
      case "low":
        return product.low_stock;
      case "safe":
        return product.safe_quantity > 0;
      default:
        return true;
    }
  });

  useEffect(() => {
    if (selectedId) {
      document
        .getElementById("batch-management")
        ?.scrollIntoView({ block: "start" });
    }
  }, [selectedId]);

  async function run(operation: () => Promise<void>) {
    if (busyRef.current) return;

    busyRef.current = true;
    setBusy(true);
    setNotice(null);

    try {
      await operation();
    } catch (error) {
      setNotice({
        kind: "error",
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
      });
    } finally {
      busyRef.current = false;
      setBusy(false);
    }
  }

  function openEditor(value: Editor) {
    setNotice(null);
    setEditor(value);
  }

  function applyProduct(product: Product) {
    setProducts((previous) =>
      previous.some((item) => item.id === product.id)
        ? previous.map((item) =>
            item.id === product.id ? product : item
          )
        : [product, ...previous]
    );
  }

  async function refresh() {
    const result = await getInventoryWorkspace(
      selectedId ?? undefined
    );

    if (!result.ok) {
      throw new Error(result.error);
    }

    setProducts(result.data.products);
    setBatches(result.data.batches);
    setHasLoaded(true);
    setHistory(null);

    setNotice({
      kind: "success",
      message: "Inventory refreshed successfully.",
    });
  }

  function selectProduct(product: Product) {
    void run(async () => {
      const result = await getInventoryBatches(
        product.id
      );

      if (!result.ok) {
        throw new Error(result.error);
      }

      setBatches(result.data);
      setHistory(null);
      setSelectedId(product.id);
    });
  }

  function archiveProduct(product: Product) {
    if (
      !window.confirm(
        `Archive "${product.name}"? Its batch and movement history will be preserved.`
      )
    ) {
      return;
    }

    void run(async () => {
      const result = await archiveInventoryProduct(
        product.id
      );

      if (!result.ok) {
        throw new Error(result.error);
      }

      applyProduct(result.data);

      setNotice({
        kind: "success",
        message: "Product archived successfully.",
      });
    });
  }

  function showHistory(batch: InventoryBatch) {
    void run(async () => {
      const result = await getInventoryMovements(
        batch.id
      );

      if (!result.ok) {
        throw new Error(result.error);
      }

      setHistory({
        batchId: batch.id,
        batchNumber: batch.batch_number,
        movements: result.data,
      });
    });
  }

  async function refreshAfterBatch(
    productId: string,
    savedBatch: InventoryBatch
  ) {
    setBatches((previous) =>
      previous.some((item) => item.id === savedBatch.id)
        ? previous.map((item) =>
            item.id === savedBatch.id ? savedBatch : item
          )
        : [savedBatch, ...previous]
    );

    setHistory(null);
    setEditor(null);

    try {
      const result = await getInventoryWorkspace(
        productId
      );

      if (!result.ok) {
        throw new Error(result.error);
      }

      setProducts(result.data.products);
      setBatches(result.data.batches);
      setHasLoaded(true);

      setNotice({
        kind: "success",
        message: "Inventory saved successfully.",
      });
    } catch {
      setNotice({
        kind: "warning",
        message:
          "Your change was saved, but the product summary could not be refreshed. Use Refresh inventory to update it. Do not repeat the adjustment.",
      });
    }
  }

  function submitEditor(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (!editor) return;

    const draft = editor;
    const formData = new FormData(event.currentTarget);

    const value = (name: string) =>
      String(formData.get(name) ?? "").trim();

    void run(async () => {
      if (draft.kind === "product") {
        const result = await saveInventoryProduct(
          {
            name: value("name"),
            sku: value("sku"),
            category: value("category"),
            unit: value("unit"),
            selling_price: value("selling_price"),
            reorder_level: Number(
              value("reorder_level")
            ),
          },
          draft.product?.id
        );

        if (!result.ok) {
          throw new Error(result.error);
        }

        applyProduct(result.data);

        if (!draft.product) {
          setFilter("active");
          setSearch("");
        }

        setEditor(null);

        setNotice({
          kind: "success",
          message: "Product saved successfully.",
        });

        return;
      }

      if (draft.kind === "batch") {
        const data = {
          batch_number: value("batch_number"),
          cost_price: value("cost_price"),
          received_date: value("received_date"),
          expiry_date: value("expiry_date") || null,
        };

        const result = draft.batch
          ? await updateInventoryBatch(
              draft.batch.id,
              data
            )
          : await createInventoryBatch(
              draft.productId,
              {
                ...data,
                quantity: Number(value("quantity")),
              }
            );

        if (!result.ok) {
          throw new Error(result.error);
        }

        await refreshAfterBatch(
          draft.productId,
          result.data
        );

        return;
      }

      const quantityChange = Number(
        value("quantity_change")
      );

      if (
        !Number.isInteger(quantityChange) ||
        quantityChange === 0
      ) {
        throw new Error(
          "Enter a non-zero whole-number quantity."
        );
      }

      const result = await adjustInventoryBatch(
        draft.batch.id,
        {
          quantity_change: quantityChange,
          reason: value("reason"),
        }
      );

      if (!result.ok) {
        throw new Error(result.error);
      }

      await refreshAfterBatch(
        draft.productId,
        result.data
      );
    });
  }

  return (
    <div
      className="space-y-6"
      aria-busy={busy}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-brand-dark">
            Inventory overview
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Live stock information from your store.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            disabled={busy}
            onClick={() => void run(refresh)}
            className={secondaryButton}
          >
            <RefreshCw
              className={`h-4 w-4 ${busy ? "animate-spin" : ""}`}
            />
            Refresh inventory
          </button>

          <button
            type="button"
            disabled={busy || !hasLoaded}
            onClick={() =>
              openEditor({ kind: "product" })
            }
            className={primaryButton}
          >
            <Plus className="h-4 w-4" />
            Add product
          </button>
        </div>
      </div>

      {notice && !editor && (
        <NoticeBox notice={notice} />
      )}

      {hasLoaded && (
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="glass-card p-4 sm:p-5"
            >
              <div
                className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl ${metric.color}`}
              >
                <metric.icon className="h-5 w-5" />
              </div>

              <p className="text-2xl font-extrabold tabular-nums text-brand-dark sm:text-3xl">
                {metric.value}
              </p>

              <p className="mt-1 text-xs font-medium leading-relaxed text-muted-foreground sm:text-sm">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      )}

      {selectedProduct && (
        <section
          id="batch-management"
          className="glass-card scroll-mt-6 space-y-5 p-5 sm:p-7"
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-brand">
                Batch management
              </p>

              <h2 className="mt-1 break-words text-2xl font-extrabold text-brand-dark">
                {selectedProduct.name}
              </h2>

              <p className="mt-1 text-sm text-muted-foreground">
                {selectedProduct.sku} ·{" "}
                {selectedProduct.category} ·{" "}
                {selectedProduct.unit}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {selectedProduct.is_active && (
                <button
                  type="button"
                  disabled={busy}
                  className={primaryButton}
                  onClick={() =>
                    openEditor({
                      kind: "batch",
                      productId: selectedProduct.id,
                    })
                  }
                >
                  <Plus className="h-4 w-4" />
                  Receive batch
                </button>
              )}

              <button
                type="button"
                disabled={busy}
                onClick={() => {
                  setSelectedId(null);
                  setBatches([]);
                  setHistory(null);
                }}
                className={secondaryButton}
              >
                <X className="h-4 w-4" />
                Close details
              </button>
            </div>
          </div>

          {!selectedProduct.is_active && (
            <Badge className="bg-slate-100 text-slate-700">
              Archived — read only
            </Badge>
          )}

          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {[
              ["Total stock", selectedProduct.total_quantity],
              [
                "Available stock",
                selectedProduct.available_quantity,
              ],
              [
                "Near expiry",
                selectedProduct.near_expiry_quantity,
              ],
              ["Expired", selectedProduct.expired_quantity],
            ].map(([label, quantity]) => (
              <div
                key={label}
                className="rounded-2xl border border-white bg-white/70 p-4"
              >
                <p className="text-xs text-muted-foreground">
                  {label}
                </p>

                <p className="mt-1 text-xl font-bold text-brand-dark">
                  {quantity}
                </p>
              </div>
            ))}
          </div>

          {batches.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-indigo-200 bg-white/45 p-8 text-center">
              <Package className="mx-auto mb-3 h-8 w-8 text-indigo-300" />

              <p className="font-semibold text-brand-dark">
                No batches recorded yet
              </p>

              <p className="mt-1 text-sm text-muted-foreground">
                Receive a batch to start tracking stock.
              </p>
            </div>
          ) : (
            <div className="grid gap-4 lg:grid-cols-2">
              {batches.map((batch) => {
                const status =
                  statusStyles[batch.expiry_status];

                return (
                  <article
                    key={batch.id}
                    className="space-y-4 rounded-2xl border border-white bg-white/80 p-4 sm:p-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="break-all font-bold text-brand-dark">
                          {batch.batch_number}
                        </h3>

                        <p className="mt-1 text-xs text-muted-foreground">
                          {batch.quantity}{" "}
                          {selectedProduct.unit}
                        </p>
                      </div>

                      <Badge className={status.className}>
                        {status.label}
                      </Badge>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <p className="text-xs text-muted-foreground">
                          Cost per unit
                        </p>
                        <p className="font-semibold">
                          {money(batch.cost_price)}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-muted-foreground">
                          Received
                        </p>
                        <p className="font-semibold">
                          {batch.received_date}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-muted-foreground">
                          Expiry date
                        </p>
                        <p className="font-semibold">
                          {batch.expiry_date ?? "Not applicable"}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-muted-foreground">
                          Expiry countdown
                        </p>
                        <p className="font-semibold">
                          {batch.days_to_expiry === null
                            ? "—"
                            : batch.days_to_expiry < 0
                              ? `${Math.abs(batch.days_to_expiry)} days overdue`
                              : batch.days_to_expiry === 0
                                ? "Today"
                                : `${batch.days_to_expiry} days`}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 border-t border-indigo-100 pt-3">
                      {selectedProduct.is_active && (
                        <>
                          <button
                            type="button"
                            disabled={busy}
                            className={secondaryButton}
                            onClick={() =>
                              openEditor({
                                kind: "batch",
                                productId: selectedProduct.id,
                                batch,
                              })
                            }
                          >
                            <Pencil className="h-4 w-4" />
                            Edit
                          </button>

                          <button
                            type="button"
                            disabled={busy}
                            className={secondaryButton}
                            onClick={() =>
                              openEditor({
                                kind: "adjustment",
                                productId: selectedProduct.id,
                                batch,
                              })
                            }
                          >
                            <ArrowLeftRight className="h-4 w-4" />
                            Adjust stock
                          </button>
                        </>
                      )}

                      <button
                        type="button"
                        disabled={busy}
                        className={secondaryButton}
                        onClick={() => showHistory(batch)}
                      >
                        <History className="h-4 w-4" />
                        History
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {history && (
            <section className="rounded-2xl border border-indigo-100 bg-white/80 p-4 sm:p-5">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-bold text-brand-dark">
                    Stock movement history
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {history.batchNumber} · Latest 100 movements
                  </p>
                </div>

                <button
                  type="button"
                  disabled={busy}
                  onClick={() => setHistory(null)}
                  aria-label="Close movement history"
                  className={secondaryButton}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {history.movements.length === 0 ? (
                <p className="py-3 text-sm text-muted-foreground">
                  No stock movements recorded.
                </p>
              ) : (
                <div className="divide-y divide-indigo-100">
                  {history.movements.map((movement) => (
                    <div
                      key={movement.id}
                      className="flex items-start justify-between gap-4 py-3"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold">
                          {movement.movement_type}
                        </p>

                        <p className="break-words text-sm text-muted-foreground">
                          {movement.reason}
                        </p>

                        <p className="mt-1 text-xs text-muted-foreground">
                          {movementDate(movement.created_at)}
                        </p>
                      </div>

                      <span
                        className={`shrink-0 text-lg font-bold ${
                          movement.quantity_change > 0
                            ? "text-emerald-700"
                            : "text-red-700"
                        }`}
                      >
                        {movement.quantity_change > 0
                          ? "+"
                          : ""}
                        {movement.quantity_change}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}
        </section>
      )}

      <section className="glass-card space-y-5 p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-brand-dark">
              Products
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              Search, filter and manage your inventory.
            </p>
          </div>

          {hasLoaded && (
            <Badge className="bg-indigo-100 text-indigo-700">
              {visibleProducts.length} results
            </Badge>
          )}
        </div>

        <div className="grid gap-3 sm:grid-cols-[1fr_220px]">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-indigo-400" />

            <input
              aria-label="Search products"
              placeholder="Search name, SKU or category..."
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              className={`${inputClass} pl-10`}
            />
          </div>

          <select
            aria-label="Filter products"
            value={filter}
            onChange={(event) =>
              setFilter(event.target.value as Filter)
            }
            className={inputClass}
          >
            <option value="active">Active products</option>
            <option value="near">Near expiry</option>
            <option value="expired">Expired stock</option>
            <option value="low">Low stock</option>
            <option value="safe">Has safe stock</option>
            <option value="archived">Archived products</option>
            <option value="all">All products</option>
          </select>
        </div>

        {!hasLoaded ? (
          <p className="py-8 text-center text-sm text-muted-foreground">
            Inventory could not be loaded. Use Refresh inventory
            to try again.
          </p>
        ) : visibleProducts.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-indigo-200 bg-white/40 p-9 text-center">
            <Boxes className="mx-auto mb-3 h-10 w-10 text-indigo-300" />

            <p className="font-bold text-brand-dark">
              {products.length === 0
                ? "Your inventory is empty"
                : "No matching products"}
            </p>

            <p className="mt-2 text-sm text-muted-foreground">
              {products.length === 0
                ? "Add your first product and receive a stock batch."
                : "Try a different search or filter."}
            </p>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {visibleProducts.map((product) => (
              <article
                key={product.id}
                className="glass-interactive flex min-w-0 flex-col gap-4 rounded-2xl border border-white bg-white/80 p-5"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
                    <Package className="h-5 w-5" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="break-words font-bold text-brand-dark">
                      {product.name}
                    </h3>

                    <p className="break-all text-xs text-muted-foreground">
                      {product.sku} · {product.category}
                    </p>
                  </div>

                  <span className="shrink-0 text-sm font-bold text-brand">
                    {money(product.selling_price)}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 rounded-xl bg-indigo-50 p-3 text-xs">
                  <div>
                    <p className="text-muted-foreground">
                      Total quantity
                    </p>

                    <p className="mt-1 text-xl font-bold text-brand-dark">
                      {product.total_quantity}
                    </p>
                  </div>

                  <div>
                    <p className="text-muted-foreground">
                      Available
                    </p>

                    <p className="mt-1 text-xl font-bold text-brand-dark">
                      {product.available_quantity}
                    </p>
                  </div>

                  <div className="text-muted-foreground">
                    Unit: {product.unit}
                  </div>

                  <div className="text-muted-foreground">
                    Reorder: {product.reorder_level}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {!product.is_active ? (
                    <Badge className="bg-slate-100 text-slate-700">
                      Archived
                    </Badge>
                  ) : (
                    <>
                      {product.expired_quantity > 0 && (
                        <Badge className="bg-red-100 text-red-700">
                          {product.expired_quantity} expired
                        </Badge>
                      )}

                      {product.near_expiry_quantity > 0 && (
                        <Badge className="bg-amber-100 text-amber-800">
                          {product.near_expiry_quantity} near expiry
                        </Badge>
                      )}

                      {product.safe_quantity > 0 && (
                        <Badge className="bg-emerald-100 text-emerald-700">
                          {product.safe_quantity} safe
                        </Badge>
                      )}

                      {product.low_stock && (
                        <Badge className="bg-violet-100 text-violet-700">
                          Low stock
                        </Badge>
                      )}

                      {product.total_quantity === 0 && (
                        <Badge className="bg-slate-100 text-slate-700">
                          Out of stock
                        </Badge>
                      )}
                    </>
                  )}
                </div>

                <p className="text-xs text-muted-foreground">
                  {product.batch_count} batch(es)
                </p>

                <div className="mt-auto space-y-2">
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => selectProduct(product)}
                    className={`${primaryButton} w-full`}
                  >
                    <Boxes className="h-4 w-4" />
                    {product.is_active
                      ? "Manage batches"
                      : "View batches"}
                  </button>

                  {product.is_active && (
                    <div className="flex gap-2">
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() =>
                          openEditor({
                            kind: "product",
                            product,
                          })
                        }
                        className={`${secondaryButton} flex-1`}
                      >
                        <Pencil className="h-4 w-4" />
                        Edit
                      </button>

                      <button
                        type="button"
                        disabled={
                          busy || product.total_quantity > 0
                        }
                        title={
                          product.total_quantity > 0
                            ? "Remaining stock must be zero before archiving."
                            : "Archive this product"
                        }
                        className={`${secondaryButton} flex-1`}
                        onClick={() => archiveProduct(product)}
                      >
                        <Archive className="h-4 w-4" />
                        Archive
                      </button>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <div className="flex items-start gap-3 rounded-2xl border border-indigo-200/50 bg-white/60 p-4 text-sm text-muted-foreground">
        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand" />

        <p>
          Expiry tracking uses Indian Standard Time. Near-expiry
          stock expires within 7 days, including today.
          Available stock excludes expired inventory.
          Archived products retain their history.
        </p>
      </div>

      {editor && (
        <InventoryEditor
          editor={editor}
          notice={notice}
          busy={busy}
          onClose={() => {
            setEditor(null);
            setNotice(null);
          }}
          onSubmit={submitEditor}
        />
      )}
    </div>
  );
}