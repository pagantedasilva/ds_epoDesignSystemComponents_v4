import React, { useEffect } from 'react';
import { Steps } from '..';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';

import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs';
import { examplesJson, infoDescription } from './config/DocsConfig'
import { argTypes } from './config/argTypes'

import { ISmartProps } from '../types';

export default {
	title: 'Navigation/Steps',
	component: Steps,
	argTypes: argTypes,
	args: {
		story: "prod"
	},
	parameters: {
		...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes)
	},
};

export const PlaygroundLite = ({
	// activeIndex,
	variant,
	readOnly,
	icon,
	...args
}: ISmartProps) => {

	// const [_activeIndex, _setActiveIndex] = React.useState(1);

	return (
		<div
			className="p-m my-0"
			style={{
				width: '500px',
				height: '250px',
			}}
		>
			<Steps
				// model={items}
				// onSelect={(event: any) => {
				// 	console.log(event.index);
				// 	_setActiveIndex(event.index);
				// }}
				// activeIndex={_activeIndex}
				variant={variant}
				icon={icon}
				// readOnly={readOnly} 
				/>
		</div>
	);
};
