import React from 'react';
import Badge from '@/components/ui/Badge';
import { BookingStatus } from '@/types/booking';
import { Colors } from '@/constants/theme';

const STATUS_CONFIG: Record<BookingStatus, { label: string; bg: string }> = {
  pending: { label: 'Pending', bg: Colors.status.pending },
  confirmed: { label: 'Confirmed', bg: Colors.status.confirmed },
  active: { label: 'Active', bg: Colors.status.active },
  completed: { label: 'Completed', bg: Colors.status.completed },
  cancelled: { label: 'Cancelled', bg: Colors.status.cancelled },
};

export default function BookingStatusBadge({ status }: { status: BookingStatus }) {
  const config = STATUS_CONFIG[status];
  return (
    <Badge
      label={config.label}
      backgroundColor={config.bg}
      color={Colors.white}
      size="md"
    />
  );
}
