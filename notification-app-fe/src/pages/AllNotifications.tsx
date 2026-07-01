import React, { useState } from 'react';
import { Container, Typography, Box, Select, MenuItem, FormControl, InputLabel, CircularProgress, Alert } from '@mui/material';
import { useNotifications } from '../hooks/useNotifications';
import { NotificationCard } from '../components/NotificationCard';
import { Log } from '../utils/logger';

export const AllNotifications: React.FC = () => {
  const [filterType, setFilterType] = useState<string>('');

  const { notifications, loading, error, readIds, markAsRead } = useNotifications({
    notification_type: filterType || undefined
  });

  const handleFilterChange = (e: any) => {
    Log('frontend', 'info', 'page', `User changed filter type to ${e.target.value}`);
    setFilterType(e.target.value);
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h4" fontWeight="bold">All Notifications</Typography>

        <FormControl sx={{ minWidth: 150 }} size="small">
          <InputLabel>Filter by Type</InputLabel>
          <Select value={filterType} label="Filter by Type" onChange={handleFilterChange}>
            <MenuItem value=""><em>All Types</em></MenuItem>
            <MenuItem value="Placement">Placement</MenuItem>
            <MenuItem value="Result">Result</MenuItem>
            <MenuItem value="Event">Event</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}><CircularProgress /></Box>
      ) : (
        <Box>
          {notifications.length === 0 ? (
            <Typography color="text.secondary" align="center">No notifications found.</Typography>
          ) : (
            notifications.map(notif => (
              <NotificationCard
                key={notif.ID}
                notification={notif}
                isRead={readIds.has(notif.ID)}
                onClick={markAsRead}
              />
            ))
          )}
        </Box>
      )}
    </Container>
  );
};
