import React, { useState } from 'react';
import { Tabs, TabsProps } from '..';
import { useStyletron } from '../../../Themes';
import { FormControl } from '../../Form-control';
import { Tab } from '../../Tab';
import { OpenInNew } from '../../../Icons/OpenInNew';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';

import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { Label, Paragraph } from '../../Typography';
import { Button } from '../../Button';
export default {
	title: 'Navigation/Tabs/Behaviours/Manage Selected',
	component: Tabs,
	parameters: {
		argTypes: {
			disabled: { table: { category: 'Theme and layout' } },
			reverse: { table: { category: 'Theme and layout' } },
			headerColor: { table: { category: 'Theme and layout' } },
			fill: {
				table: { category: 'Theme and layout' },
				control: {
					type: 'radio',
					options: ['fixed', 'intrinsic'],
				},
				defaultValue: 'intrinsic'
			},
			orientation: {
				table: { category: 'Theme and layout' },
				control: {
					type: 'radio',
					options: ['horizontal', 'vertical']
				},
				defaultValue: 'horizontal'
			},
			arrows: { table: { disable: true, category: 'Theme and layout' } },
			fitTabs: { table: { category: 'Theme and layout' } },
			noUnderline: { table: { category: 'Theme and layout' } },
			size: {
				table: { category: 'Theme and Layout' },
				control: { type: 'radio', options: ['mini', 'compact', 'large', 'default'] },
				defaultValue: 'default',
			},
			children: { table: { disable: true } },
			items: { table: { disable: true } },
			activeKey: { table: { disable: true } },
			initTab: { table: { category: 'Control' } },
			activateOnFocus: { table: { category: 'Control' } },
			onChange: { table: { disable: true } },
			renderAll: { table: { disable: true } },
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
		docs: {
			page: () => (
				<div className="docstable">
					<style>{playgroundStyles}</style>
					<Primary />
					<ArgsTable story={PRIMARY_STORY} />
				</div>
			),
			source: {
				type: 'code',
				code: `export const ManageSelected = () => {
	const [activeTab, setActiveTab] = React.useState<React.Key>(0);
	return (
		<Tabs activeKey={activeTab} onChange={(params) => setActiveTab(params.activeKey)}
			items={[
				{
					content: <div>
						<Paragraph >Content 1</Paragraph>
						<Button className="ml-auto" onClick={() => { setActiveTab(1) }}>Next tab</Button>
					</div>,
					value: '0',
					title: 'First',
				},
				{
					content: <div>
						<Paragraph >Content 2</Paragraph>
						<Button className="ml-auto" onClick={() => { setActiveTab(2) }}>Last tab</Button>
					</div>,
					value: '1',
					title: (<>Second <OpenInNew className="m-0 ml-xs" /></>),
				},
				{
					content: <div>
						<Paragraph >Content 3</Paragraph>
						<Button className="ml-auto" onClick={() => { setActiveTab(0) }}>First tab</Button>
					</div>,
					value: '2',
					title: 'Tab without content',
				},
			]} />
	);
};`
			}
		},
	},
};



export const ManageSelected = () => {
	const [activeTab, setActiveTab] = React.useState<React.Key>(0);
	return (
		<Tabs activeKey={activeTab} onChange={(params) => setActiveTab(params.activeKey)}
			items={[
				{
					content: <div>
						<Paragraph >Content 1</Paragraph>
						<Button className="ml-auto" onClick={() => { setActiveTab(1) }}>Next tab</Button>
					</div>,
					value: '0',
					title: 'First',
				},
				{
					content: <div>
						<Paragraph >Content 2</Paragraph>
						<Button className="ml-auto" onClick={() => { setActiveTab(2) }}>Last tab</Button>
					</div>,
					value: '1',
					title: (<>Second <OpenInNew className="m-0 ml-xs" /></>),
				},
				{
					content: <div>
						<Paragraph >Content 3</Paragraph>
						<Button className="ml-auto" onClick={() => { setActiveTab(0) }}>First tab</Button>
					</div>,
					value: '2',
					title: 'Tab without content',
				},
			]} />
	);
};