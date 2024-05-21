import React from 'react';
import { FlippingCard } from '..';
import { FlippingCardStandardProps } from '../types';

export default {
	title: 'Cards/Flipping Card',
	component: FlippingCard,
	argTypes: {
		overrides: { table: { disable: false } },
	},
};

export const Playground = ({ ...args }: FlippingCardStandardProps) => {
	return <FlippingCard {...args}></FlippingCard>;
};
