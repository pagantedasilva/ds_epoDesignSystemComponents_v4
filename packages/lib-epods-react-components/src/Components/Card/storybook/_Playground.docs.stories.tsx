import React from 'react';

import { Button } from '../../Button';
import { CardFooter } from '../view';
import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { Card, CardProps } from '..';

import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { examplesJson, infoDescription } from './config/DocsConfig'
import { argTypes } from './config/argTypes'

export default {
	title: 'Information/Card',
	component: Card,
	argTypes: argTypes,
	args: {
		story: "prod"
	},
	parameters: {
		...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes)
	},
};

export const PlaygroundLite = ({ header = 'Card title', icon = 'home', ...args }: CardProps) => {
	return (
		<div
			className="p-m my-0"
			style={{
				height: '300px',
				width: '500px',
			}}
		>
			<Card header={header} {...args} icon={icon}>
				<div className="d-flex justify-content-between">
					<PlaceholderComponent className="mt-0 mb-0" />
					<img width="250px" className="ml-s" src="https://picsum.photos/130" alt="an abstract background" />
				</div>
			</Card>
		</div>
	);
};
