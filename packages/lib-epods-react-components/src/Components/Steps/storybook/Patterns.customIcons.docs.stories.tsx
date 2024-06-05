import React from 'react';
import { Steps } from '..';
import { ISmartProps } from '../types';
import { argTypes } from './config/argTypes';

export default {
	title: 'Navigation/Steps/Patterns/Custom Icons',
	component: Steps,
	argTypes: {
		readOnly: argTypes.readOnly
	}
}

export const CustomIcons = ({
	activeIndex, // ??
	readOnly
}: ISmartProps) => {

	const [_activeIndex, _setActiveIndex] = React.useState(activeIndex);

	const itemsLabels: string[] = ['Personal', 'Seat', 'Payment', 'Confirmation'];
	const itemsIcons: string[] = ['person', 'chair', 'cash', 'check'];

	return (
		<Steps
			activeIndex={_activeIndex}
			setActiveIndex={() => _setActiveIndex}
			variant={'square-icon'}
			itemsLabels= {itemsLabels}
			itemsIcons={itemsIcons}
			readOnly={readOnly}
		/>
	);
}
