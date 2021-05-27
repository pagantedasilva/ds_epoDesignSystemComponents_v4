import React, { useState } from 'react';
import { PanelFooter } from '..';
import { useStyletron } from '../../../Themes';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { Button } from '../../Button';
import { Checkbox } from '../../Checkbox';
import { FormControl } from '../../Form-control';
import { Link } from '../../Link';
import MemoPanel, { DocPanel as Panel, IPropTypes } from './PanelDoc';

import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
export default {
	title: 'Drupal/Information/Panel',
	component: Notification,
	argTypes: {
		title: { table: { category: 'Content' }, defaultValue: 'Panel header ' },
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
					<style>
						{
							'#anchor--drupal-overlays-dialog--info {position: relative; z-index: 100;} .docstable table tr th:not(:first-child):not(:last-child), .docstable table tr td:not(:first-child):not(:last-child) { display: none }'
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

export const PlaygroundLite = ({ title = 'Panel header', expanded = true, ...args }: IPropTypes) => (
	<div
		className="p-m my-0 mx-auto"
		style={{
			width: '500px',
			height: '250px',
		}}
	>
		<Panel {...args} title={title}>
			<p>
				Praesent condimentum ante ac ipsum aliquam, acscelerisque velit sagittis. Ut sit amet libero
				scelerisque, accumsan ante vitae, hendrerit tellus. Nullam metus est, vehicula a aliquet id, lobortis in
				mauris.
			</p>
			<PanelFooter>
				<div>
					<Link href="#">More info</Link>
				</div>
				<div className="d-flex align-items-center">
					<Button>Action</Button>
				</div>
			</PanelFooter>
		</Panel>
	</div>
);
