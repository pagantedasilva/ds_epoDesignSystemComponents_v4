import React from 'react';

import { Badge } from '..';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';

export default {
	title: 'Information/Badge/ThemeAndLayout/Themes',
	component: Badge,
	args: {
		story: "dev" // STORYBOOK :: SEARCH AND REPLACE
	},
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
			<Badge className="mr-l" theme="red">
				5
			</Badge>
			<Badge className="mr-l" theme="green">
				20
			</Badge>
			<Badge className="mr-l" theme="grey">
				400
			</Badge>
		</>
	);
};`
			},
		},
	},
};

export const Themes = () => {
	return (
		<div className="p-s">
			<Badge className="mr-l" theme="red">
				5
			</Badge>
			<Badge className="mr-l" theme="green">
				20
			</Badge>
			<Badge className="mr-l" theme="grey">
				400
			</Badge>
		</div>
	);
};