import PageHeader from "../components/PageHeader";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import EmptyState from "../components/EmptyState";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { useNotifications } from "../context/NotificationContext";
import { formatDate } from "../utils/format";

const ICONS = { booking: "🧾", offer: "🏷️", system: "⚙️" };

export default function Notifications() {
  useDocumentTitle("Notifications");
  const { items, unreadCount, loading, error, refresh, markRead, markAllRead, remove } = useNotifications();

  return (
    <>
      <PageHeader title="Notifications" subtitle={`${unreadCount} unread`}>
        {items.length > 0 && (
          <button type="button" onClick={markAllRead} className="btn-outline">
            Mark all as read
          </button>
        )}
      </PageHeader>

      <div className="container-page py-8">
        <ErrorMessage message={error} onRetry={refresh} />
        {loading ? (
          <Loader label="Loading notifications…" />
        ) : items.length === 0 ? (
          <EmptyState
            title="No notifications"
            description="Booking updates, price drops and account alerts will appear here."
            actionLabel="Browse hotels"
            actionTo="/hotels"
          />
        ) : (
          <ul className="space-y-3">
            {items.map((n) => (
              <li
                key={n._id}
                className={`card flex gap-4 p-5 ${n.isRead ? "" : "border-l-4 border-brand-600"}`}
              >
                <span className="text-2xl" aria-hidden="true">{ICONS[n.type] || "🔔"}</span>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-semibold">{n.title}</h2>
                    {!n.isRead && <span className="chip">New</span>}
                  </div>
                  <p className="mt-1 text-sm text-brand-700">{n.message}</p>
                  <p className="mt-1 text-xs text-brand-700">{formatDate(n.createdAt)}</p>
                </div>
                <div className="flex flex-col gap-2 text-sm">
                  {!n.isRead && (
                    <button type="button" onClick={() => markRead(n._id)} className="font-semibold text-brand-600 hover:underline">
                      Mark read
                    </button>
                  )}
                  <button type="button" onClick={() => remove(n._id)} className="font-semibold text-red-600 hover:underline">
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
