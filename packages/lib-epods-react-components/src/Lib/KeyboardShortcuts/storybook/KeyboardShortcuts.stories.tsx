// import '../../../wdyr';
import { styled } from 'baseui';
import React from 'react';
import { Button } from '../../../Components';
import { MIcon } from '../../../Components/Icon';
import { StatefulTooltip } from '../../../Components/Tooltip/viewStateful';
import { focusRing } from '../../../Themes/base/focusRing';
import { useKeyboardShortcut } from '../hooks/useKeyboardShortcut';
import { KeyboardShortcutsProvider } from '../KeyboardShortcutsProvider';
import { Story } from '@storybook/addon-docs/blocks';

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
				id: 'W1',
				group: 'Miscellaneous',
				name: 'Shortcut title 1',
				initialKeys: 'meta+1',
			},
			{
				id: 'W2',
				group: 'Miscellaneous',
				name: 'Shortcut title 2',
				initialKeys: 'meta+2',
			},
			{
				id: 'W3',
				group: 'Miscellaneous',
				name: 'Shortcut title 3',
				initialKeys: 'meta+3',
			},
			{
				id: 'W4',
				group: 'Miscellaneous',
				name: 'Shortcut title 4',
				initialKeys: 'meta+4',
			},
			{
				id: 'W5',
				group: 'Miscellaneous',
				name: 'Shortcut title 5',
				initialKeys: 'meta+5',
			},
			{
				id: 'W6',
				group: 'Miscellaneous',
				name: 'Shortcut title 6',
				initialKeys: 'meta+6',
			},
			{
				id: 'W7',
				group: 'Miscellaneous',
				name: 'Shortcut title 7',
				initialKeys: 'meta+7',
			},
			{
				id: 'W8',
				group: 'Miscellaneous',
				name: 'Shortcut title 8',
				initialKeys: 'meta+8',
			},
			{
				id: 'W9',
				group: 'Miscellaneous',
				name: 'Shortcut title 9',
				initialKeys: 'meta+9',
			},
			{
				id: 'Wundefined',
				group: 'Miscellaneous',
				name: 'Shortcut title 12',
				initialKeys: 'meta+C',
			},
			{
				id: 'widget-collapse',
				group: 'Miscellaneous',
				name: 'Shortcut title 10',
				initialKeys: 'meta+A',
			},
			{
				id: 'widget-expand',
				group: 'Miscellaneous',
				name: 'Shortcut title 11',
				initialKeys: 'meta+B',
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
			<h1 style={{ color: '' }}>Shortcut Manager Example</h1>
			<p style={{ color: 'red' }}>Status: work in progress for v3.1</p>
			<h2 style={{ color: '' }}>Available shortcuts</h2>
			<table vertical-align="left">
				<thead>
					<tr align="left">
						<th width="285px">Function</th>
						<th>Shortcut</th>
						<th>Comment</th>
					</tr>
				</thead>
				<tbody>
					<tr align="left">
						<td>Open/Close shortcuts manager</td>
						<td>Ctrl + h</td>
						<td></td>
					</tr>
					<tr align="left">
						<td>Toggle Spotlight</td>
						<td>Ctrl + SPACE</td>
						<td></td>
					</tr>
					<tr align="left">
						<td>Enable/Disable voice commands</td>
						<td>Ctrl + Shift + 6</td>
						<td>No functionality/Not working</td>
					</tr>
					<tr align="left">
						<td>Open/Close shortcuts manager</td>
						<td>Alt + h</td>
						<td></td>
					</tr>
				</tbody>
			</table>
			<AlertCurrentTime />
		</div >
	);
};
Base.decorators = [withProvider];

const WidgetBase = styled('div', {
	background: '#fdfdfd',
	border: '1px solid #ddd',
	borderRadius: '4px',
	padding: '10px',
	':focus-within': focusRing,
});

export const Widget: React.FC<React.ComponentProps<'div'> & {
	id: number;
	title: string;
}> & any = ({ id, title, children, ...rest }) => {
	const ref = React.useRef<HTMLDivElement>();
	const [isCollapsed, setIsCollapsed] = React.useState(false);

	const { keys: keysCollapse } = useKeyboardShortcut({
		id: 'widget-collapse',
		focusedScope: ref,
		handler: () => {
			setIsCollapsed(true);
		},
	});
	const { keys: keysExpand } = useKeyboardShortcut({
		id: 'widget-expand',
		focusedScope: ref,
		handler: () => {
			setIsCollapsed(false);
		},
	});

	const { keys: keysFocus } = useKeyboardShortcut({
		id: `W${id}`,
		handler: () => {
			ref.current?.focus();
		},
	});

	return (
		<div {...rest}>
			<WidgetBase tabIndex={0} ref={ref} id={`widget-${id}`} style={isCollapsed ? {} : { height: '100%' }}>
				<div className="d-flex align-items-center mb-s">
					<h2 className="h4">
						{title} <span style={{ fontSize: '75%' }}>({keysFocus})</span>
					</h2>
					<div className="ml-auto">
						<Button onClick={() => setIsCollapsed(val => !val)} theme="tertiary-phantom">
							<MIcon
								aria-hidden="true"
								size="1em"
								icon={isCollapsed ? 'unfold_more' : 'unfold_less'}
								className="mr-xs"
							/>
							{isCollapsed ? <>Expand ({keysExpand})</> : <>Collapse ({keysCollapse})</>}
						</Button>
					</div>
				</div>

				{isCollapsed ? null : children}
			</WidgetBase>
		</div>
	);
};
Widget.decorators = [withProvider];

export const MFE = () => {
	const root = useKeyboardShortcut({
		id: 'root',
		handler: () => {
			alert('root shortcut');
		},
	});
	return <button onClick={() => root.trigger()}>Trigger Root Manually ({root.keys})</button>;
};
MFE.decorators = [
	Story => (
		<KeyboardShortcutsProvider
			allShortcuts={[
				{
					id: 'root',
					name: `Root`,
					initialKeys: 'ctrl+a',
				},
			]}
			mfeConfigUrls={['http://localhost:8080/static/shortcuts.json']}
		>
			<pre>decorator</pre>
			<Story />
		</KeyboardShortcutsProvider>
	),
];
