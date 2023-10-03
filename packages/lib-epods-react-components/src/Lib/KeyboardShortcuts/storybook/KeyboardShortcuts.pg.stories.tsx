import React, { useState } from 'react';
import { Button } from '../../../Components/Button';

import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { argTypes } from './config/argTypes';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { examplesJson, infoDescription } from './config/DocsConfig';

import { KeyboardShortcutsProvider } from '../KeyboardShortcutsProvider';
import { shortcuts } from '../ui/data/shortcuts';
import DemoApp from './DemoApp';

export default {
	title: 'EPO/KeyboardShortcuts',
	argTypes: argTypes,
	parameters: {
		...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
	},
};

export const _Playground = ({ ...args }) => {
	return (
		<div className='p-m h-100'>
			<style>${`body{height: 400px; max-height: 100vh; padding: 0 !important;}`}</style>
			<KeyboardShortcutsProvider disableDefault={false} allShortcuts={shortcuts} {...args} workspace="STORY_KBM">
				<DemoApp />
			</KeyboardShortcutsProvider>
		</div>
	);
};
