import { Bell, DoorOpen, FileSearch, LayoutDashboard, MailBell, ShieldCheck, UsersRound } from "lucide-react";

const navItems = [
  { id: "dashboard", label: "运行总览", icon: LayoutDashboard },
  { id: "devices", label: "门禁设备", icon: ShieldCheck },
  { id: "visitors", label: "访客记录", icon: UsersRound },
  { id: "notifications", label: "到访通知", icon: MailBell },
  { id: "alarms", label: "异常报警", icon: Bell },
  { id: "logs", label: "开门日志", icon: FileSearch },
];

export function AppShell({ activeView, onChangeView, children, unreadCount = 0 }) {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <DoorOpen size={28} />
          <div>
            <strong>智慧门禁</strong>
            <span>社区安防管理</span>
          </div>
        </div>
        <nav className="nav-list">
          {navItems.map((item) => {
            const Icon = item.icon;
            const showBadge = item.id === "notifications" && unreadCount > 0;
            return (
              <button
                className={`nav-item ${activeView === item.id ? "active" : ""}`}
                key={item.id}
                onClick={() => onChangeView(item.id)}
                type="button"
              >
                <Icon size={18} />
                <span>{item.label}</span>
                {showBadge && <span className="nav-badge">{unreadCount > 99 ? "99+" : unreadCount}</span>}
              </button>
            );
          })}
        </nav>
      </aside>
      <main className="main-content">{children}</main>
    </div>
  );
}
