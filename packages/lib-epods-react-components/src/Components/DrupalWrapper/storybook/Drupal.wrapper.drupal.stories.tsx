import { Primary } from '@storybook/addon-docs/blocks';
import React from 'react';
import { DrupalWrapper } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { IItems } from '../../Breadcrumbs/types';
import { Breadcrumbs } from '../../Breadcrumbs';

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
	const values: IItems[] = [
		{ home: true, href: 'javascript:void(0)' },
		{ label: 'Services', href: 'javascript:void(0)' },
		{ label: 'Platforms', href: 'javascript:void(0)' },
		{ label: 'Technologies', href: 'javascript:void(0)' },
	];

	return (
		<DrupalWrapper active="analytics">
			<style>
				{`body {
					padding: 0 !important
				}`}
			</style>
			<Breadcrumbs className="pt-m p-bm" items={values} />
			<p>Children</p>
		</DrupalWrapper>
	);
};
