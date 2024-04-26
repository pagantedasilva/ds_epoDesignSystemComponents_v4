import React from 'react';

import { Button, ButtonProps } from '..';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { TButton } from '..';
import { Fullscreen } from '../../../Icons/Fullscreen';
import { FileDownload } from '../../../Icons/FileDownload';
import { Send } from '../../../Icons/Send';

export default {
	title: 'Basics/Button/ThemeAndLayout/Icons',
	component: Button,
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
		<div style={{ height: '80px' }}>
			<Button className="mr-s" endEnhancer={<FileDownload />} theme="toggle">
				Download
			</Button>
			<Button className="mr-s" startEnhancer={<Fullscreen />} theme="toggle" isSelected>
				Full screen
			</Button>
			<TButton tooltip={{
				content: 'Close',
				placement: 'bottomLeft',
			}} className="mr-s" iconBefore="close" aria-label="action_name" theme="secondary" />
			<TButton tooltip={{
				content: 'Send',
				placement: 'bottomLeft',
			}} className="mr-s" endEnhancer={<Send />} aria-label="action_name" />
		</div>
	);
};`
			},
		},
	},
};

export const Icons = () => {
	return (
		<div style={{ height: '80px' }}>
			<Button className="mr-s" endEnhancer={<FileDownload size="medium" />} theme="toggle">
				Download
			</Button>
			<Button className="mr-s" startEnhancer={<Fullscreen size="medium" />} theme="toggle" isSelected>
				Full screen
			</Button>
			<TButton tooltip={{
				content: 'Close',
				placement: 'bottomLeft',
			}} className="mr-s" iconBefore="close" aria-label="action_name" theme="secondary" />
			<TButton tooltip={{
				content: 'Send',
				placement: 'bottomLeft',
			}} className="mr-s" endEnhancer={<Send size="medium" />} aria-label="action_name" />
		</div>
	);
};
