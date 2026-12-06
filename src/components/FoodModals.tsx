import { useEffect } from 'react';
import { X, Printer, MapPin, CreditCard } from 'lucide-react';
import { Order } from '../types/delivery';
import { formatInr } from '../lib/deliveryStore';

interface OrderReceiptModalProps {
  order: Order | null;
  onClose: () => void;
}

export function OrderReceiptModal({ order, onClose }: OrderReceiptModalProps) {
  useEffect(() => {
    if (!order) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [order, onClose]);

  if (!order) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D1510]/70 p-4 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="receipt-title"
        className="w-full max-w-lg rounded-2xl border border-[#E3DED3] bg-white p-6 shadow-2xl dark:border-[#263B2D] dark:bg-[#142119]"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#EAE5DB] pb-4 dark:border-[#263B2D]">
          <div>
            <p className="text-xs font-medium text-[#617364] dark:text-[#A7B8AA]">
              Order Receipt · {order.id}
            </p>
            <h2
              id="receipt-title"
              className="font-display mt-0.5 text-xl font-bold text-[#18261B] dark:text-[#F4F5EF]"
            >
              {order.restaurantName}
            </h2>
            <p className="mt-1 text-xs text-[#617364] dark:text-[#A7B8AA]">
              Placed {new Date(order.placedAt).toLocaleString()} · Status: {order.status}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order receipt"
            className="rounded-lg p-1.5 text-[#617364] transition-colors hover:bg-[#ECF4EE] dark:text-[#A7B8AA] dark:hover:bg-[#192A20]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 grid gap-3 text-sm">
          <div className="flex items-start gap-2.5 text-xs text-[#617364] dark:text-[#A7B8AA]">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1E6B3A] dark:text-[#4ADE80]" />
            <div>
              <span className="font-semibold text-[#18261B] dark:text-[#F4F5EF]">
                {order.customerName}
              </span>{' '}
              ({order.customerPhone}) — {order.deliveryAddress}
            </div>
          </div>

          <div className="flex items-center gap-2.5 text-xs text-[#617364] dark:text-[#A7B8AA]">
            <CreditCard className="h-4 w-4 shrink-0 text-[#C2410C] dark:text-[#FB923C]" />
            <span>Paid via {order.paymentMethod}</span>
          </div>

          {order.notes && (
            <p className="rounded-lg bg-[#FAF8F4] px-3 py-2 text-xs text-[#617364] dark:bg-[#0D1510] dark:text-[#A7B8AA]">
              Delivery note: {order.notes}
            </p>
          )}
        </div>

        <div className="mt-5 border-t border-[#EAE5DB] pt-4 dark:border-[#263B2D]">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#EAE5DB] text-left text-xs text-[#617364] dark:border-[#263B2D] dark:text-[#A7B8AA]">
                <th className="pb-2 font-medium">Dish</th>
                <th className="pb-2 text-center font-medium">Qty</th>
                <th className="pb-2 text-right font-medium">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3EFE7] dark:divide-[#192A20]">
              {order.items.map((item) => (
                <tr key={item.menuItemId}>
                  <td className="py-2.5 text-[#18261B] dark:text-[#F4F5EF]">
                    <span className="font-medium">{item.name}</span>
                    <span className="ml-2 text-xs text-[#617364] dark:text-[#A7B8AA]">
                      {item.isVeg ? 'Veg' : 'Non-Veg'}
                    </span>
                  </td>
                  <td className="font-mono-tabular py-2.5 text-center text-[#617364] dark:text-[#A7B8AA]">
                    {item.qty}
                  </td>
                  <td className="font-mono-tabular py-2.5 text-right font-semibold text-[#18261B] dark:text-[#F4F5EF]">
                    {formatInr(item.price * item.qty)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-4 grid gap-1.5 border-t border-[#EAE5DB] pt-3 text-xs dark:border-[#263B2D]">
            <div className="flex justify-between text-[#617364] dark:text-[#A7B8AA]">
              <span>Item subtotal</span>
              <span className="font-mono-tabular">{formatInr(order.subtotal)}</span>
            </div>
            <div className="flex justify-between text-[#617364] dark:text-[#A7B8AA]">
              <span>Delivery fee</span>
              <span className="font-mono-tabular">{formatInr(order.deliveryFee)}</span>
            </div>
            <div className="flex justify-between text-[#617364] dark:text-[#A7B8AA]">
              <span>GST (5%)</span>
              <span className="font-mono-tabular">{formatInr(order.tax)}</span>
            </div>
            <div className="mt-1 flex justify-between border-t border-[#EAE5DB] pt-2 text-sm font-bold text-[#18261B] dark:border-[#263B2D] dark:text-[#F4F5EF]">
              <span>Total</span>
              <span className="font-mono-tabular">{formatInr(order.total)}</span>
            </div>
          </div>
        </div>

        <div className="no-print mt-5 flex justify-end gap-3">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E3DED3] px-3.5 py-2 text-xs font-medium text-[#18261B] transition-colors hover:bg-[#ECF4EE] whitespace-nowrap shrink-0 dark:border-[#263B2D] dark:text-[#F4F5EF] dark:hover:bg-[#192A20]"
          >
            <Printer className="h-3.5 w-3.5" />
            Print receipt
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-[#C2410C] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#9A3412] whitespace-nowrap shrink-0 dark:bg-[#F97316] dark:text-[#0D1510] dark:hover:bg-[#FB923C]"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
