import { BellRing, CheckCheck, MailOpen, UserRound } from "lucide-react";

import { EmptyState } from "../../components/EmptyState";
import { StatusBadge } from "../../components/StatusBadge";
import { formatDateTime } from "../../utils/format";

export function NotificationCenter({ data }) {
  const unreadCount = data.notifications.filter((n) => n.status === "unread").length;

  return (
    <section className="view-stack">
      <header className="page-header">
        <div>
          <h1>访客到访通知</h1>
          <p>访客开门成功后，系统自动向被访住户推送到访提醒。</p>
        </div>
        {unreadCount > 0 && (
          <button
            className="btn-secondary"
            onClick={() => data.markAllNotificationsRead()}
            type="button"
          >
            <CheckCheck size={16} />
            全部标记已读
          </button>
        )}
      </header>

      <div className="notification-list">
        {data.notifications.map((notification) => (
          <article
            className={`notification-item ${notification.status === "unread" ? "unread" : ""}`}
            key={notification.id}
          >
            <div className="notification-icon">
              {notification.status === "unread" ? (
                <BellRing size={20} />
              ) : (
                <MailOpen size={20} />
              )}
            </div>
            <div className="notification-body">
              <div className="notification-title">
                <strong>{notification.title}</strong>
                <div>
                  <StatusBadge value={notification.status} label={notification.status_display} />
                </div>
              </div>
              <p className="notification-message">{notification.message}</p>
              <dl className="notification-meta">
                <div>
                  <dt><UserRound size={14} />受访人</dt>
                  <dd>{notification.recipient}</dd>
                </div>
                <div>
                  <dt>门禁设备</dt>
                  <dd>{notification.device_name} · {notification.device_location}</dd>
                </div>
                <div>
                  <dt>访客电话</dt>
                  <dd>{notification.visitor_phone}</dd>
                </div>
                <div>
                  <dt>到访时间</dt>
                  <dd>{formatDateTime(notification.created_at)}</dd>
                </div>
              </dl>
              {notification.status === "unread" && (
                <button
                  className="btn-text"
                  onClick={() => data.markNotificationRead(notification.id)}
                  type="button"
                >
                  标记为已读
                </button>
              )}
            </div>
          </article>
        ))}
      </div>
      {!data.notifications.length && <EmptyState />}
    </section>
  );
}
