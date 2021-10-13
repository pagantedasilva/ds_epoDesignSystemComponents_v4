import React from 'react';

import {
	TemplateExamples,
	StaticButton,
	ChangingButton,
	ChangingButtonFromOption,
	ChangingButtonToggle,
} from './SplitButtonDoc';

import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';

export default {
	title: 'Drupal/Basics/Split-button',
	component: TemplateExamples,
	argTypes: {
		theme: {
			table: { category: 'Non-properties' },
			options: ['primary', 'secondary', 'tertiary', 'toggle'],
		},
		template: {
			table: { category: 'Non-properties' },
			options: [
				'Static button',
				'Changing label in button',
				'Changing label in button from option',
				'Toggle button',
			],
			defaultValue: 'Static button',
			description: 'Select a pattern',
		},
	},
	parameters: {
		docs: {
			source: {
				type: 'code', // It shows all code of story not only the button definition
			},
			page: () => (
				<div className="docstable">
					<style>{playgroundStyles}</style>
					{/* <Title />
			<Subtitle />
			<Description /> */}
					<Primary />
					<ArgsTable story={PRIMARY_STORY} />
					{/* <Stories /> */}
				</div>
			),
		},
	},
};

export const PlaygroundLite = ({ template = 'Static button' as any, theme = 'primary' as any }) => {

	return (
		<div className="p-m pb-xl mb-xl">
			{template == 'Static button' && <StaticButton theme={theme} />}
			{template == 'Changing label in button' && <ChangingButton theme={theme} />}
			{template == 'Changing label in button from option' && <ChangingButtonFromOption theme={theme} />}
			{template == 'Toggle button' && <ChangingButtonToggle theme={theme} />}
		</div>
	);
};
