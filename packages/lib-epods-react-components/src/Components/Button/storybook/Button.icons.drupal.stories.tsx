import React from 'react';

import { Button, IPropTypes } from './ButtonDoc';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { TButton } from '..';
import { Fullscreen } from '../../../Icons/Fullscreen';
import { FileDownload } from '../../../Icons/FileDownload';

export default {
	title: 'Drupal/Basics/Button/Icons',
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

export const Example = ({ children = 'Button', className, iconAfter, theme, ...args }: any) => {
	return (
		<div style={{ height: '80px' }}>
			<Button {...args} className="mr-s" endEnhancer={<FileDownload />} theme="toggle">
				Download
			</Button>
			<Button {...args} className="mr-s" startEnhancer={<Fullscreen />} theme="toggle" isSelected>
				Full screen
			</Button>
			<TButton {...args} tooltip={{
				content: 'Close',
				placement: 'bottomLeft',
			}} className="mr-s" iconBefore="close" aria-label="action_name" theme="secondary" />
			<TButton {...args} tooltip={{
				content: 'Send',
				placement: 'bottomLeft',
			}} className="mr-s" iconAfter="send" aria-label="action_name" />
		</div>
	);
};
