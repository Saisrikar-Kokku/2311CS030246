import React from 'react';
import { Card, CardContent, Typography, Box, Chip } from '@mui/material';
import { Notification } from '../utils/prioritySort';
import { Log } from '../utils/logger';

interface NotificationCardProps {
  notification: Notification;
  isRead: boolean;
  onClick: (id: string) => void;
}

export const NotificationCard: React.FC<NotificationCardProps> = ({ notification, isRead, onClick }) => {
  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Placement': return 'error';
      case 'Result': return 'warning';
      case 'Event': return 'info';
      default: return 'default';
    }
  };

  const handleClick = () => {
    Log('frontend', 'debug', 'component', `User clicked notification ${notification.ID}`);
    onClick(notification.ID);
  };

  return (
    <Card
      onClick={handleClick}
      sx={{
        mb: 2,
        cursor: 'pointer',
        bgcolor: isRead ? 'grey.50' : 'background.paper',
        opacity: isRead ? 0.8 : 1,
        borderLeft: isRead ? 'none' : '4px solid #1976d2',
        transition: 'all 0.2s ease-in-out',
        '&:hover': { transform: 'translateY(-2px)', boxShadow: 3 }
      }}
    >
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
          <Typography
            variant="h6"
            component="div"
            fontWeight={isRead ? 'normal' : 'bold'}
            color={isRead ? 'text.secondary' : 'text.primary'}
          >
            {notification.Message}
          </Typography>
          <Chip
            label={notification.Type}
            color={getTypeColor(notification.Type) as any}
            size="small"
            sx={{ ml: 2, fontWeight: 'bold' }}
          />
        </Box>
        <Typography variant="caption" color="text.secondary">
          {new Date(notification.Timestamp).toLocaleString()}
        </Typography>
      </CardContent>
    </Card>
  );
};
