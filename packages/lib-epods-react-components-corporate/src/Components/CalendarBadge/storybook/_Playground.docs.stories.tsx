import React from 'react';
import { CalendarBadge, CalendarBadgeDay, CalendarBadgeMonth } from '..';
import { CalendarBadgeStandardProps } from '../types';

export default {
  title: 'Information/CalendarBadge',
  component: CalendarBadge,
  argTypes: {
    overrides: { table: { disable: false } },
  },
};

export const Playground = ({ ...args }: CalendarBadgeStandardProps) => {
  return (
    <CalendarBadge {...args}>
      <CalendarBadgeMonth>Jan</CalendarBadgeMonth>
      <CalendarBadgeDay>30</CalendarBadgeDay>
    </CalendarBadge>
  );
};
