import React from 'react';

import { Button, ButtonProps } from '..';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { argTypes } from './config/argTypes'
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { examplesJson, infoDescription } from './config/DocsConfig'
import { ArrowForward } from '../../../../lib/Icons/ArrowForward';

export default {
	title: 'Basics/Button',
	component: Button,
	argTypes: argTypes,
	args: {
		story: "prod"
	},
	parameters: {
		...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
		design: {
			type: "figma",
			url: "https://www.figma.com/file/Nk3Qxy3Gwx0p167KLAL6gd/3.0.1-Button?node-id=558-39021&t=eeCcsiZ8NaY193P8-0" // <-- paste here!
		  }
	},
};

export const PlaygroundLite = ({ children, ...args }: ButtonProps) => (
	<div className="p-m">
		<Button startEnhancer={<ArrowForward />} />
	</div>
);
