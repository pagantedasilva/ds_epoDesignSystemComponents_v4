// import '../../../wdyr';
import React from 'react';
import { useKeyboardShortcut } from '../hooks/useKeyboardShortcut';
import { KeyboardShortcutsProvider } from '../KeyboardShortcutsProvider';

export default {
	title: 'Experimental/KeyboardShortcuts',
	argTypes: {},
	parameters: {
		layout: 'fullscreen',
		docs: {
			source: {
				// type: 'code' // It shows all code of story not only the badge definition
			},
			description: {
				component: '',
			},
		},
	},
};
const withProvider = Story => (
	<KeyboardShortcutsProvider
		initialPanelIsOpened={false}
		allShortcuts={[
			{
				id: 'C0',
				name: `Alert the current time`,
				initialKeys: 'ctrl+a',
			},
			{
				id: '1',
				name: `This is a shortcut with a long title, and I mean, really long`,
				initialKeys: 'ctrl+j',
			},
			{
				id: '2',
				group: 'Shortcut category title',
				name: 'This is a shortcut with a long title',
				initialKeys: 'shift+A',
			},
			{
				id: '3',
				group: 'Shortcut category title',
				name: 'Shortcut title',
				initialKeys: 'shift+B',
			},
			{
				id: '4',
				group: 'Shortcut category title',
				name: 'This shortcut can’t be desactivated by the user',
				initialKeys: 'shift+C',
				isDesactivatable: false,
			},
			{
				id: '5',
				group: 'Shortcut category title',
				name: 'This shortcut can’t be changed by the user',
				initialKeys: 'shift+D',
				isOverridable: false,
			},
			{
				id: 'M1',
				group: 'Miscellaneous',
				name: 'Shortcut title 1',
				initialKeys: 'meta+1',
			},
			{
				id: 'M2',
				group: 'Miscellaneous',
				name: 'Shortcut title 2',
				initialKeys: 'meta+2',
			},
			{
				id: 'M3',
				group: 'Miscellaneous',
				name: 'Shortcut title 3',
				initialKeys: 'meta+3',
			},
			{
				id: 'M4',
				group: 'Miscellaneous',
				name: 'Shortcut title 4',
				initialKeys: 'meta+4',
			},
			{
				id: 'M5',
				group: 'Miscellaneous',
				name: 'Shortcut title 5',
				initialKeys: 'meta+5',
			},
			{
				id: 'M6',
				group: 'Miscellaneous',
				name: 'Shortcut title 6',
				initialKeys: 'meta+6',
			},
			{
				id: 'M7',
				group: 'Miscellaneous',
				name: 'Shortcut title 7',
				initialKeys: 'meta+7',
			},
			{
				id: 'M8',
				group: 'Miscellaneous',
				name: 'Shortcut title 8',
				initialKeys: 'meta+8',
			},
			{
				id: 'M9',
				group: 'Miscellaneous',
				name: 'Shortcut title 9',
				initialKeys: 'meta+9',
			},
		]}
	>
		<Story />
	</KeyboardShortcutsProvider>
);

function AlertCurrentTime() {
	useKeyboardShortcut({
		id: 'C0',
		handler: () => {
			alert(`The current time is: ${new Date().toLocaleTimeString('en')}`);
		},
	});

	return null;
}

function AlertColleagueTimezone() {
	useKeyboardShortcut({
		id: 'C0',
		handler: () => {
			alert(`The current time is: ${new Date().toLocaleTimeString('en')}`);
		},
	});

	return null;
}

export const Base = ({ children = 50, ...args }: any) => {
	return (
		<div style={{ width: '100vw', height: '100vh' }}>
			<h1 style={{ color: 'red' }}>(NOT READY FOR USING)</h1>
			<AlertCurrentTime />
		</div>
	);
};
Base.decorators = [withProvider];
