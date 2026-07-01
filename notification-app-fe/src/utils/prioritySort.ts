export type NotificationType = 'Placement' | 'Result' | 'Event';

export interface Notification {
  ID: string;
  Type: NotificationType;
  Message: string;
  Timestamp: string;
}

const getWeight = (type: NotificationType): number => {
  switch (type) {
    case 'Placement': return 3;
    case 'Result': return 2;
    case 'Event': return 1;
    default: return 0;
  }
};

export const getTopPriorityNotifications = (notifications: Notification[]): Notification[] => {
  const sorted = [...notifications].sort((a, b) => {
    const weightA = getWeight(a.Type);
    const weightB = getWeight(b.Type);

    if (weightA !== weightB) {
      return weightB - weightA;
    }

    const timeA = new Date(a.Timestamp).getTime();
    const timeB = new Date(b.Timestamp).getTime();
    return timeB - timeA;
  });

  return sorted.slice(0, 10);
};
