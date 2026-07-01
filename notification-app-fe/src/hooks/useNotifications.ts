import { useState, useEffect, useCallback } from 'react';
import { fetchNotifications, FetchNotificationsParams } from '../api/notifications';
import { Notification } from '../utils/prioritySort';
import { Log } from '../utils/logger';

export const useNotifications = (params?: FetchNotificationsParams) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [readIds, setReadIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    try {
      const stored = localStorage.getItem('read_notifications');
      if (stored) {
        setReadIds(new Set(JSON.parse(stored)));
      }
    } catch (e) {
      Log('frontend', 'warn', 'hook', 'Failed to parse read notifications from localStorage');
    }
  }, []);

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      await Log('frontend', 'debug', 'hook', 'Triggering fetchNotifications from useNotifications');

      const data = await fetchNotifications(params);
      setNotifications(data);
    } catch (err: any) {
      setError(err.message || 'An error occurred while fetching notifications.');
    } finally {
      setLoading(false);
    }
  }, [params?.limit, params?.page, params?.notification_type]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const markAsRead = useCallback((id: string) => {
    setReadIds(prev => {
      if (prev.has(id)) return prev;

      const next = new Set(prev);
      next.add(id);
      localStorage.setItem('read_notifications', JSON.stringify(Array.from(next)));
      Log('frontend', 'info', 'state', `Notification ${id} marked as read`);
      return next;
    });
  }, []);

  return { notifications, loading, error, readIds, markAsRead, reload: loadData };
};
