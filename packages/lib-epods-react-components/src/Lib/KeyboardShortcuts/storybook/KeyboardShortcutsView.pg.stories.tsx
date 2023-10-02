import React, { useState } from 'react';
import { Button } from '../../../Components/Button';

import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { argTypes } from './config/argTypes';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { examplesJson, infoDescription } from './config/DocsConfig';

import ShortcutsListDrawer from '../ui/ShortcutsListDrawer';
import { TView } from '../ui/types';
import { KeyboardShortcutsProvider } from '../KeyboardShortcutsProvider';
import { shortcuts } from '../ui/data/shortcuts';

export default {
	title: 'EPO/KeyboardShortcuts',
	argTypes: argTypes,
	parameters: {
		...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
	},
};

export const _Playground = ({ ...args }) => {
	const { title, isOpen, showBackdrop, viewMode } = args;
	const [openShortcutsList, setOpenShortcutsList] = useState(isOpen);

	return (
		<div className='p-m' style={{ height: '400px', zIndex: 2 }}>
			<Button
				aria-label='anchor top'
				className='m-s'
				onClick={() => {
					setOpenShortcutsList(true);
				}}
			>
				Open Shortcuts List
			</Button>
			<KeyboardShortcutsProvider allShortcuts={shortcuts} workspace="STORY_KBM">
				<ShortcutsListDrawer
					viewMode={viewMode}
					showBackdrop={showBackdrop}
					title={title}
					zIndex={10}
					offset='50px'
					isOpen={openShortcutsList}
					onCloseShorcuts={() => {
						setOpenShortcutsList(false);
					}}
				/>
			</KeyboardShortcutsProvider>
		</div>
	);
};
