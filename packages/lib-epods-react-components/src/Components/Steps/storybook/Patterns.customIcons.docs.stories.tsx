import React from 'react';
import { Steps } from '..';
import { ISmartProps } from '../types';
import { argTypes } from './config/argTypes';

export default {
	title: 'Navigation/Steps/Patterns/Custom Icons',
	component: Steps,
	argTypes: {
		readOnly: argTypes.readOnly,
		customIcons: argTypes.customIcons,
		customLabels: argTypes.customLabels
	}
}

export const CustomIcons = ({
	activeIndex,
	readOnly,
	customIcons,
	customLabels,
	...args
}: ISmartProps) => {

	const [_activeIndex, _setActiveIndex] = React.useState(activeIndex);

	
    const items = [
		{
			icon: 'apps',
			label: '1'
		},
		{
			icon: 'mode_edit',
			label: '2'
		},
		{
			icon: 'home',
			label: '3'
		},
	];
	

	return (
		<div className="p-m my-0" style={{ width: '500px', height: '250px' }}>
			<Steps
				activeIndex={_activeIndex}
				setActiveIndex={() => _setActiveIndex}
				variant={'square-icon'}
				customLabels={customLabels}
				customIcons={customIcons}
				readOnly={readOnly}
			/>
		</div>
	);
}
