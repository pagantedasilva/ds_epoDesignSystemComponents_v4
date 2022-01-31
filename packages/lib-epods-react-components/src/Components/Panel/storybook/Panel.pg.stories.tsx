import React, { useState } from 'react';
import { PanelFooter, Panel, PanelProps, StatefulPanel } from '..';
import { Button } from '../../Button';
import { Link } from '../../Link';
import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';

import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';

export default {
	title: 'Drupal/Information/Panel',
	component: StatefulPanel,
	argTypes: {
		title: { table: { category: 'Content' }, defaultValue: 'Panel header ' },
		headerEllipsis: {
			table: { category: 'Content', disable: true },
			type: 'boolean',
			defaultValue: 'Panel header ',
		},
		children: { table: { disable: true } },
		//action: { table: { category: 'Content' } },
		//onAction: { table: { category: 'Content' } },
		onChange: { table: { disable: true } },
		onClick: { table: { disable: true } },
		onKeyDown: { table: { disable: true } },
		disabled: { table: { disable: true } },
		expanded: { table: { disable: true } },
		withoutContainer: { table: { disable: true } },
		renderPanelContent: { table: { disable: true } },
		renderAll: { table: { disable: true } },
		'header-props': { table: { disable: true } },
		text: { table: { disable: true } },
		theme: { table: { disable: true } },
		link: { table: { disable: true } },
		externalLink: { table: { disable: true } },
		layout: { table: { disable: true } },
		// -----------------------------------
		id: { table: { disable: true } },
		key: { table: { disable: true } },
		ref: { table: { disable: true } },
		className: { table: { disable: true } },
		'root-ref': { table: { disable: true } },
		'root-role': { table: { disable: true } },
		'root-tabindex': { table: { disable: true } },
		'root-props': { table: { disable: true } },
		name: { table: { disable: true } },
		tabIndex: { table: { disable: true } },
		'input-props': { table: { disable: true } },
	},
	parameters: {
		docs: {
			page: () => (
				<div className="docstable">
					<style>{playgroundStyles}</style>
					<Primary />
					<ArgsTable story={PRIMARY_STORY} />
				</div>
			),
		},
	},
};

export const PlaygroundLite = ({
	title = 'Panel header',
	expanded = true,
	onClick,
	onKeyDown,
	...args
}: PanelProps) => {

	return (
		<div
			className="p-m my-0"
			style={{
				width: '500px',
				height: '250px',
			}}
		>
			<StatefulPanel
				{...args}
				title={title}
			>
				<PlaceholderComponent className="mt-0 mb-0" />
			</StatefulPanel>
		</div>
	);
};
