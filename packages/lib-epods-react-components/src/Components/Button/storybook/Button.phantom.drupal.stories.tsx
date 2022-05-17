import React from 'react';

import { Button, IPropTypes } from './ButtonDoc';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { TButton } from '..';
import { Link } from '../../Link';
import { Star } from '../../../Icons/Star';

export default {
	title: 'Drupal/Basics/Button/Phantom',
	component: Button,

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
			<div className="mb-m">
				<Button theme="tertiary-phantom" startEnhancer={<Star size="small" />}>
					Favourites
				</Button>
			</div>
			<div className="mb-m">
				<Button theme="tertiary-phantom" iconBefore="search">
					Search
				</Button>
			</div>
			<div className="mb-m">
				<Button className="mr-s" iconBefore="person" theme="tertiary-phantom">
					User
				</Button>
			</div>
		</>
	);
};`
			},
		},
	},
};

export const Example = () => {
	return (
		<>
			<div className="mb-m">
				<Button theme="tertiary-phantom" startEnhancer={<Star size="small" />}>
					Favourites
				</Button>
			</div>
			<div className="mb-m">
				<Button theme="tertiary-phantom" iconBefore="search">
					Search
				</Button>
			</div>
			<div className="mb-m">
				<Button className="mr-s" iconBefore="person" theme="tertiary-phantom">
					User
				</Button>
			</div>
		</>
	);
};
