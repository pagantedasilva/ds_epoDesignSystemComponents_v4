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
	argTypes: {
		readOnly: argTypes.readOnly,
		variant: argTypes.variant,
		defaultIcon: argTypes.defaultIcon
	},
	parameters: {
		...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes)
	},
};

export const PlaygroundLite = ({
	activeIndex,
	setActiveIndex,
	variant,
	readOnly,
	defaultIcon,
	...args
}: ISmartProps) => {

	const [_activeIndex, _setActiveIndex] = React.useState(activeIndex);

	return (
		<div className="p-m my-0" style={{ width: '500px', height: '250px' }}>
			<Steps
				activeIndex={_activeIndex}
				setActiveIndex={() => _setActiveIndex}
				variant={variant}
				defaultIcon={defaultIcon}
				readOnly={readOnly}
				customIcons=''
				customLabels=''
			/>
		</div>
	);
};
