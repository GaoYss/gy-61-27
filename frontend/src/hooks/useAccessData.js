import { useCallback, useEffect, useMemo, useState } from "react";

import { accessApi } from "../api/client";

export function useAccessData() {
  const [state, setState] = useState({
    loading: true,
    error: "",
    stats: null,
    devices: [],
    visitors: [],
    alarms: [],
    logs: [],
    notifications: [],
  });

  const load = useCallback(async () => {
    try {
      const [stats, devices, visitors, alarms, logs, notifications] = await Promise.all([
        accessApi.stats(),
        accessApi.devices(),
        accessApi.visitors(),
        accessApi.alarms(),
        accessApi.doorLogs(),
        accessApi.notifications(),
      ]);
      setState((current) => ({
        ...current,
        loading: false,
        error: "",
        stats,
        devices,
        visitors,
        alarms,
        logs,
        notifications,
      }));
    } catch (error) {
      setState((current) => ({ ...current, loading: false, error: error.message }));
    }
  }, []);

  const markNotificationRead = useCallback(async (id) => {
    try {
      await accessApi.markNotificationRead(id);
      setState((current) => ({
        ...current,
        notifications: current.notifications.map((n) =>
          n.id === id ? { ...n, status: "read", status_display: "已读" } : n
        ),
      }));
      if (state.stats) {
        setState((current) => ({
          ...current,
          stats: {
            ...current.stats,
            unread_notifications: Math.max((current.stats?.unread_notifications || 1) - 1, 0),
          },
        }));
      }
    } catch (error) {
      console.error("Failed to mark notification read:", error);
    }
  }, [state.stats]);

  const markAllNotificationsRead = useCallback(async () => {
    try {
      await accessApi.markAllNotificationsRead();
      setState((current) => ({
        ...current,
        notifications: current.notifications.map((n) => ({
          ...n,
          status: "read",
          status_display: "已读",
        })),
        stats: current.stats ? { ...current.stats, unread_notifications: 0 } : current.stats,
      }));
    } catch (error) {
      console.error("Failed to mark all notifications read:", error);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return useMemo(
    () => ({ ...state, markNotificationRead, markAllNotificationsRead, reload: load }),
    [state, markNotificationRead, markAllNotificationsRead, load]
  );
}
