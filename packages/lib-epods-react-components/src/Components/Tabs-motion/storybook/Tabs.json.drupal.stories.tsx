import React, { useState } from 'react';
import { Tabs } from '..';
import { useStyletron } from '../../../Themes';
import { FormControl } from '../../Form-control';
import { Tab } from '../../Tab-motion';
import { OpenInNew } from '../../../Icons/OpenInNew';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';

import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
export default {
	title: 'Drupal/Navigation/Tabs/JsonDefinitions',
	component: Tabs,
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
				code: `export const Example = () => {
	return (
		<>
			<Tabs
				items={[
					{
						content: 'Tab with content',
						value: '0',
						title: 'First',
					},
					{
						content: 'Tab with content and custom title',
						value: '1',
						title: (<>Second <OpenInNew className="m-0 ml-xs" /></>),
					},
					{
						value: '2',
						title: 'Tab without content',
					},
				]}
			></Tabs>
			<PlaceholderComponent />
		</>
	);
};`
			}
		},
	},
};

export const Example = () => {
	return (
		<>
			<Tabs
				items={[
					{
						content: 'Tab with content',
						value: '0',
						title: 'First',
					},
					{
						content: 'Tab with content and custom title',
						value: '1',
						title: (<>Second <OpenInNew className="m-0 ml-xs" /></>),
					},
					{
						value: '2',
						title: 'Tab without content',
					},
				]}
			></Tabs>
			<PlaceholderComponent />
		</>
	);
};
