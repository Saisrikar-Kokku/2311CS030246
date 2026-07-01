import { Log } from '../utils/logger';
import { Notification } from '../utils/prioritySort';

const BASE_URL = 'http://4.224.186.213/evaluation-service';

export interface FetchNotificationsParams {
  limit?: number;
  page?: number;
  notification_type?: string;
}

export const fetchNotifications = async (params?: FetchNotificationsParams): Promise<Notification[]> => {
  try {
    await Log('frontend', 'info', 'api', 'Initiated fetchNotifications call');

    const url = new URL(`${BASE_URL}/notifications`);
    if (params) {
      if (params.limit) url.searchParams.append('limit', params.limit.toString());
      if (params.page) url.searchParams.append('page', params.page.toString());
      if (params.notification_type) url.searchParams.append('notification_type', params.notification_type);
    }

    const token = localStorage.getItem('access_token');

    if (!token) {
      await Log('frontend', 'warn', 'api', 'No access token found in localStorage');
    }

    const response = await fetch(url.toString(), {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      throw new Error(`Server returned ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    await Log('frontend', 'info', 'api', `Successfully fetched ${data.notifications?.length || 0} notifications`);
    return data.notifications || [];
  } catch (error) {
    await Log('frontend', 'error', 'api', 'Failed to fetch notifications');
    throw error;
  }
};
