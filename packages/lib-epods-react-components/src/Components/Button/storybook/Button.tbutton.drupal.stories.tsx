import React from 'react';

import { Button, IPropTypes } from './ButtonDoc';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { TButton } from '..';

export default {
	title: 'Drupal/Basics/Button/Examples/TooltipButton',
	component: Button,
	
	parameters: {
		docs: {
			page: () => (
				<div className="docstable">
					<style>{playgroundStyles}</style>
					<Primary />
				</div>
			),
		},
	},
};

export const TooltipButton = ({ children = 'Button', ...args }: any) => (
	<div className="p-m">
		<TButton tooltip="Tooltip text" {...args} >{children}</TButton>
	</div>
);
