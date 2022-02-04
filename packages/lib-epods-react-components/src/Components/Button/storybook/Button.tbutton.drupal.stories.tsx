import React from 'react';

import { Button, IPropTypes } from './ButtonDoc';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { TButton } from '..';

export default {
	title: 'Drupal/Basics/Button/TooltipButton',
	component: Button,

	parameters: {
		docs: {
			page: () => (
				<div className="docstable">
					<style>{playgroundStyles}</style>
					<Primary />
				</div>
			),
			source: {
				type: 'code',
				code: `export const Example = () => (
	<div className="p-m">
		<TButton tooltip={{
			content: 'Manager page',
			placement: 'bottomLeft',
		}}>Button</TButton>
	</div>
);`
			},
		},
	},
};

export const Example = () => (
	<div className="p-m">
		<TButton tooltip={{
			content: 'Manager page',
			placement: 'bottomLeft',
		}}>Button</TButton>
	</div>
);
