import React from 'react';

import { Steps } from '..';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs';
import { examplesJson, infoDescription } from './config/DocsConfig'
import { argTypes } from './config/argTypes'
import { ISmartProps } from '../types';

export default {
	title: 'Navigation/Steps',
	component: Steps,
	argTypes: argTypes,
	parameters: {
		...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes)
	},
};

export const PlaygroundLite = ({
	activeIndex,
	setActiveIndex,
	variant,
	readOnly,
	icon,
	...args
}: ISmartProps) => {

	const [_activeIndex, _setActiveIndex] = React.useState(activeIndex);

	const itemsLabels: string[] = [];
	const itemsIcons: string[] = [];

	return (
		<Steps
			activeIndex={_activeIndex}
			setActiveIndex={() => _setActiveIndex}
			variant={variant}
			itemsLabels= {itemsLabels}
			itemsIcons={itemsIcons}
			icon={icon}
			readOnly={readOnly}
		/>
	);
};
