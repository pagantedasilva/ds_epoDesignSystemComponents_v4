import React, { useState } from 'react';
import { DocCard as _Card, IPropTypes } from './CardDoc';

import '@epo/css-framework/lib/index.min.css';
import { Button } from '../../Button';
import { Link } from '../../Link';
import { Badge } from '../../Badge';
import { CardFooter } from '../view';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Checkbox } from '../../Checkbox';
import { MIcon } from '../../Icon';

import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
export default {
	title: 'Drupal/Information/Card',
	component: _Card,
	argTypes: {
		icon: { table: { category: 'Theme and layout' }, defaultValue: 'home' },
		header: { table: { category: 'Content' }, defaultValue: 'Card title' },
		headerEllipsis: { table: { category: 'Theme and layout' } },
		headerBackground: { table: { category: 'Theme and layout' }, control: { type: 'color' } },
		expanded: { table: { category: 'Theme and layout' } },
		hideSeparator: { table: { category: 'Content' } },
		// -----------------------------------
		children: { table: { disable: true } },
		id: { table: { disable: true } },
		ref: { table: { disable: true } },
		className: { table: { disable: true } },
		'root-ref': { table: { disable: true } },
		'root-role': { table: { disable: true } },
		'root-tabindex': { table: { disable: true } },
		'root-props': { table: { disable: true } },
	},
	parameters: {
		docs: {
			page: () => (
				<div className="docstable">
					<style>
						{
							' .sbdocs.sbdocs-content {max-width: none;width: 99%;} .sbdocs.sbdocs-wrapper{padding: 0}  .docstable table  tr th:not(:first-child):not(:last-child), .docstable table tr td:not(:first-child):not(:last-child) { display: none }'
						}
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

export const PlaygroundLite = ({ header = 'Card title', icon = 'home', ...args }: IPropTypes) => {
	const no = 6;
	const arr = new Array(no - 1).fill(true, 0, no - 1);

	return (
		<div
			className="p-m my-0"
			style={{
				height: '300px',
				width: '500px',
			}}
		>
			<_Card header={header} {...args} icon={icon}>
				<div className="d-flex justify-content-between">
					<p>
						Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
						labore et dolore elitmagna aliqua ut labore et dolor eiusmod.
					</p>
					<img width="250px" className="ml-s" src="https://picsum.photos/130" />
				</div>
				<CardFooter>
					<Button theme="secondary">Button</Button>
				</CardFooter>
			</_Card>
		</div>
	);
};
