import React from 'react';

import { Button, IPropTypes } from './ButtonDoc';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { TButton } from '..';
import { OpenInNew } from '../../../Icons/OpenInNew';

export default {
	title: 'Drupal/Basics/Button/AsLink',
	component: Button,

	parameters: {
		docs: {
			page: () => (
				<div className="docstable">
					<style>{playgroundStyles}</style>
					<Primary />
				</div>
			),
		},
	},
};

export const Example = () => {
	return (
		<>
			<div className="mb-m">
				<Button $as="a" href="https://www.google.com"
					endEnhancer={<OpenInNew />}
					className="mr-s">
					Primary Anchor
				</Button>
				<Button $as="a" href="https://www.google.com"
					theme="secondary" endEnhancer={<OpenInNew />}
					className="mr-s">
					Secondary Anchor
				</Button>
				<Button $as="a" href="https://www.google.com"
					theme="tertiary" endEnhancer={<OpenInNew />}
					className="mr-s">
					Tertiary Anchor
				</Button>
			</div>
		</>
	);
};
