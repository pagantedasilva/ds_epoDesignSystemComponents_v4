import React from 'react';
import { CalendarBadge, CalendarBadgeDay, CalendarBadgeMonth } from '..';
import { CalendarBadgeProps } from '../types';

export default {
	title: 'Information/CalendarBadge',
	component: CalendarBadge,
	argTypes: {
		overrides: { table: { disable: false } },
	},
};

export const Playground = ({ ...args }: CalendarBadgeProps) => {
	return (
		<CalendarBadge {...args}>
			<CalendarBadgeMonth>Jan</CalendarBadgeMonth>
			<CalendarBadgeDay>30</CalendarBadgeDay>
		</CalendarBadge>
	);
};
