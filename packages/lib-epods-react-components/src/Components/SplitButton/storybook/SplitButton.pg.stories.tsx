import React from 'react';

import {
	TemplateExamples,
	StaticButton,
	ChangingButton,
	ChangingButtonFromOption,
	ChangingButtonToggle,
} from './SplitButtonDoc';

import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';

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
			options: ['Static button', 'Changing label in button', 'Changing label in Button From Option', 'Toggle button'],
			defaultValue: 'Static button',
			description: 'Select a pattern'
		},
	},
	parameters: {
		docs: {
			source: {
				type: 'code', // It shows all code of story not only the button definition
			},
			page: () => (
				<div className="docstable">
					<style>
						{`
						.docblock-argstable-body tr[title*="Hide"] td:first-child span {
							color: #333333;
							text-transform: none;
							font-size: var(--epods--font-size-p);
							font-family: var(--epods--font-secondary-semibold);
							font-weight: 100;
							letter-spacing: 0;
						}
						
						.docblock-argstable-body tr[title*="Hide"] td {
							background: #f7f7f7 !important;
							border-bottom: 0.1rem solid #d9d9d9;
						}
						
						.docblock-argstable-body tr:not([title*="Hide"]) td:first-child span {
							font-weight: 100;
						}
						
						tbody.docblock-argstable-body {
							border-radius: 0 !important;
							box-shadow: 0 0 0 0.1rem var(--epods--color-bluegrey-100) !important;
						}
						
						.sbdocs.sbdocs-preview {
							border: 0.1rem solid var(--epods--color-bluegrey-100) !important;
							box-shadow: none;
							border-radius: 0;
						}
						
						.os-content {
							padding-left: 0.6rem !important;
							background: #f7f7f7;
							border-bottom: 0.1rem solid #d9d9d9;
						}
						
						button[title="Reset controls"] {
							border-radius: 0.4rem;
							height: 3rem;
							margin-top: -0.6rem;
							background: white;
							color: var(--epods--color-bluegrey-500);
						}

						thead.docblock-argstable-head tr th {
							color: #333 !important;
						}

						.os-content pre {
							background: #333 !important;
							margin-left: -0.6rem;
						}
						.os-content button {

							height: 3rem;
							width: 3rem;
							border-radius: 0;
							margin-top: 0.5rem;
							margin-left: 0;

							color: #333;
						}
						
						.sbdocs.sbdocs-preview {
							margin-top: 0;
						}
						.sbdocs.sbdocs-content
						{
							max-width: none;width: 99.6%;
						}
						.sbdocs.sbdocs-wrapper
						{
							padding: 0
						}
						.docstable table  tr th:not(:first-child):not(:last-child):not(nth-child(2)),
						.docstable table tr td:not(:first-child):not(:last-child):not(nth-child(2))
						{
							display: none
						}
						`}
					</style>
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
			{template == 'Changing label in Button From Option' && <ChangingButtonFromOption theme={theme} />}
			{template == 'Toggle button' && <ChangingButtonToggle theme={theme} />}
		</div>
	);
};
