import React from 'react';

import { Button, IPropTypes } from './ButtonDoc';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { TButton } from '..';
import { Link } from '../../Link';

export default {
	title: 'Drupal/Basics/Button/Hierarchy',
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

export const Example = ({ children = 'Button', className, ...args }: any) => {
	return (
		<div className="d-flex justify-content-between" style={{ maxWidth: '600px' }}>
			<div>
				<Button className="mr-s mb-s" {...args} theme="tertiary">
					Download
				</Button>
				<Button className="mr-s mb-s" {...args} theme="toggle" isSelected>
					Full screen
				</Button>
				<Link href="#" className="mr-s" {...args}>
					Read more
				</Link>
			</div>
			<div>
				<Button className="mr-s mb-s" {...args} theme="secondary">
					Cancel
				</Button>
				<Button className="mr-s mb-s" {...args}>Send</Button>
			</div>
		</div>
	);
};
