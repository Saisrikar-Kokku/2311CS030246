import React, { useState, useMemo } from 'react';
import { Container, Typography, Box, CircularProgress, Alert, Select, MenuItem, FormControl, InputLabel } from '@mui/material';
import { useNotifications } from '../hooks/useNotifications';
import { NotificationCard } from '../components/NotificationCard';
import { getTopPriorityNotifications } from '../utils/prioritySort';
import { Log } from '../utils/logger';

export const PriorityInbox: React.FC = () => {
  const [filterType, setFilterType] = useState<string>('');

  const { notifications, loading, error, readIds, markAsRead } = useNotifications();

  const priorityNotifications = useMemo(() => {
    let filtered = notifications;

    if (filterType) {
      filtered = filtered.filter(n => n.Type === filterType);
    }

    const unreadFiltered = filtered.filter(n => !readIds.has(n.ID));
    return getTopPriorityNotifications(unreadFiltered);
  }, [notifications, filterType, readIds]);

  const handleFilterChange = (e: any) => {
    Log('frontend', 'info', 'page', `Priority Inbox filter changed to ${e.target.value}`);
    setFilterType(e.target.value);
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h4" fontWeight="bold">Priority Inbox</Typography>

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
          {priorityNotifications.length === 0 ? (
            <Typography color="text.secondary" align="center">
              You're all caught up! No priority notifications right now.
            </Typography>
          ) : (
            priorityNotifications.map(notif => (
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
