import React from 'react';
import { CalendarBadge, CalendarBadgeDay, CalendarBadgeMonth } from '..';
import { CalendarBadgeProps } from '../types';

export default {
	title: 'Information/CalendarBadge',
	component: CalendarBadge,
	argTypes: {

	},
}


export const Playground = ({ children = "EPC 2023 April", ...args }: CalendarBadgeProps) => {
	return <CalendarBadge {...args}>
		<CalendarBadgeMonth>Jan</CalendarBadgeMonth>
		<CalendarBadgeDay>30</CalendarBadgeDay>
	</CalendarBadge>;
};