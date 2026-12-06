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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#060a08]/65 p-4 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="receipt-title"
        className="w-full max-w-lg rounded-2xl border border-[#d6ddd8] bg-white p-6 shadow-xl dark:border-[#283530] dark:bg-[#141a18]"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#e2e6e1] pb-4 dark:border-[#25302c]">
          <div>
            <p className="text-xs font-medium text-[#4e5953] dark:text-[#9eb0a6]">
              Order Receipt · {order.id}
            </p>
            <h2
              id="receipt-title"
              className="font-display mt-0.5 text-xl font-semibold text-[#141715] dark:text-[#edf2ef]"
            >
              {order.restaurantName}
            </h2>
            <p className="mt-1 text-xs text-[#4e5953] dark:text-[#9eb0a6]">
              Placed {new Date(order.placedAt).toLocaleString()} · Status: {order.status}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order receipt"
            className="rounded-lg p-1.5 text-[#4e5953] transition-colors hover:bg-[#eef1ee] dark:text-[#9eb0a6] dark:hover:bg-[#1e2824]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 grid gap-3 text-sm">
          <div className="flex items-start gap-2.5 text-xs text-[#4e5953] dark:text-[#9eb0a6]">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0f6b4b] dark:text-[#34d399]" />
            <div>
              <span className="font-medium text-[#141715] dark:text-[#edf2ef]">
                {order.customerName}
              </span>{' '}
              ({order.customerPhone}) — {order.deliveryAddress}
            </div>
          </div>

          <div className="flex items-center gap-2.5 text-xs text-[#4e5953] dark:text-[#9eb0a6]">
            <CreditCard className="h-4 w-4 shrink-0 text-[#0f6b4b] dark:text-[#34d399]" />
            <span>Paid via {order.paymentMethod}</span>
          </div>

          {order.notes && (
            <p className="rounded-lg bg-[#f7f7f5] px-3 py-2 text-xs text-[#4e5953] dark:bg-[#18211e] dark:text-[#9eb0a6]">
              Delivery note: {order.notes}
            </p>
          )}
        </div>

        <div className="mt-5 border-t border-[#e2e6e1] pt-4 dark:border-[#25302c]">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#e2e6e1] text-left text-xs text-[#4e5953] dark:border-[#25302c] dark:text-[#9eb0a6]">
                <th className="pb-2 font-medium">Dish</th>
                <th className="pb-2 text-center font-medium">Qty</th>
                <th className="pb-2 text-right font-medium">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eef1ee] dark:divide-[#1f2925]">
              {order.items.map((item) => (
                <tr key={item.menuItemId}>
                  <td className="py-2.5 text-[#141715] dark:text-[#edf2ef]">
                    <span className="font-medium">{item.name}</span>
                    <span className="ml-2 text-xs text-[#4e5953] dark:text-[#9eb0a6]">
                      {item.isVeg ? 'Veg' : 'Non-Veg'}
                    </span>
                  </td>
                  <td className="font-mono-tabular py-2.5 text-center text-[#4e5953] dark:text-[#9eb0a6]">
                    {item.qty}
                  </td>
                  <td className="font-mono-tabular py-2.5 text-right font-medium text-[#141715] dark:text-[#edf2ef]">
                    {formatInr(item.price * item.qty)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-4 grid gap-1.5 border-t border-[#e2e6e1] pt-3 text-xs dark:border-[#25302c]">
            <div className="flex justify-between text-[#4e5953] dark:text-[#9eb0a6]">
              <span>Item subtotal</span>
              <span className="font-mono-tabular">{formatInr(order.subtotal)}</span>
            </div>
            <div className="flex justify-between text-[#4e5953] dark:text-[#9eb0a6]">
              <span>Delivery fee</span>
              <span className="font-mono-tabular">{formatInr(order.deliveryFee)}</span>
            </div>
            <div className="flex justify-between text-[#4e5953] dark:text-[#9eb0a6]">
              <span>GST (5%)</span>
              <span className="font-mono-tabular">{formatInr(order.tax)}</span>
            </div>
            <div className="mt-1 flex justify-between border-t border-[#e2e6e1] pt-2 text-sm font-semibold text-[#141715] dark:border-[#25302c] dark:text-[#edf2ef]">
              <span>Total</span>
              <span className="font-mono-tabular">{formatInr(order.total)}</span>
            </div>
          </div>
        </div>

        <div className="no-print mt-5 flex justify-end gap-3">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#d6ddd8] px-3.5 py-2 text-xs font-medium text-[#141715] transition-colors hover:bg-[#f7f7f5] whitespace-nowrap shrink-0 dark:border-[#283530] dark:text-[#edf2ef] dark:hover:bg-[#18211e]"
          >
            <Printer className="h-3.5 w-3.5" />
            Print receipt
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-[#0f6b4b] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#0b543b] whitespace-nowrap shrink-0 dark:bg-[#34d399] dark:text-[#091510]"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
