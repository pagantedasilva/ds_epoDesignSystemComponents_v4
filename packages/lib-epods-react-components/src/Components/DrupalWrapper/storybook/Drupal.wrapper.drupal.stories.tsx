import React from 'react';

import { Primary } from '@storybook/addon-docs/blocks';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';

import { DrupalWrapper } from '..';

export default {
	title: 'Seed/DrupalWrapper',
	component: DrupalWrapper,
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
			},
		},
	},
};



export const Example = () => {

	return (
		<DrupalWrapper active="about" >
			<style>
				{`body {
					padding: 0 !important
				}`}
			</style>
			<p>Children</p>
		</DrupalWrapper>
	);
};
