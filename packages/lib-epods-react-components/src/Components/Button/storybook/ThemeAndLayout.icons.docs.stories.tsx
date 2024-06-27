import React from 'react';

import { Primary } from '@storybook/addon-docs';
import { Button, TButton } from '..';
import { FileDownload } from '@epo/epods-svg-icons/lib/Icons/FileDownload';
import { Fullscreen } from '@epo/epods-svg-icons/lib/Icons/Fullscreen';
import { Send } from '@epo/epods-svg-icons/lib/Icons/Send';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';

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
			<Button className="mr-s" endEnhancer={<FileDownload size="small" />} theme="toggle">
				Download
			</Button>
			<Button className="mr-s" startEnhancer={<Fullscreen size="small" />} theme="toggle" isSelected>
				Full screen
			</Button>
			<TButton tooltip={{
				content: 'Close',
				placement: 'bottomLeft',
			}} className="mr-s" iconBefore="close" aria-label="action_name" theme="secondary" />
			<TButton tooltip={{
				content: 'Send',
				placement: 'bottomLeft',
			}} className="mr-s" endEnhancer={<Send size="small" />} aria-label="action_name" />
		</div>
	);
};
