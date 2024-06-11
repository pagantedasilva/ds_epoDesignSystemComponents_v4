import React, { useEffect } from 'react';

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
		defaultIcon: argTypes.defaultIcon,
		model: argTypes.model,
		readOnly: argTypes.readOnly,
		variant: argTypes.variant,
	},
	parameters: {
		...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes)
	},
};

export const PlaygroundLite = ({
	defaultIcon,
	model,
	readOnly,
	variant,
	...args
}: ISmartProps) => {

	console.clear();
	const [activeIndex, setActiveIndex] = React.useState(1);

	return (
		<div className="p-m my-0" style={{ width: '500px', height: '250px' }}>
			<Steps
				model={model}
				readOnly={readOnly}
				variant={variant}
				activeIndex={activeIndex}
				setActiveIndex={setActiveIndex}
				customIcons=''
				customLabels=''
				defaultIcon={defaultIcon}
				// onSelect={(e) => setActiveIndex(e.index)}
			/>
		</div>
	);
};
