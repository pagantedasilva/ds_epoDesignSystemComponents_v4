// import '../../../wdyr';
import { styled } from 'baseui';
import React from 'react';
import { TButton } from '../../../Components/Button';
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
				id: 'C1',
				name: `Display alert`,
				initialKeys: 'alt+shift+a',
			},
			{
				id: 'Button-01',
				group: 'Button Shortcuts',
				name: `Press Button 1`,
				initialKeys: 'ctrl+1',
			},
			{
				id: 'Button-02',
				group: 'Button Shortcuts',
				name: `Press Button 2`,
				initialKeys: 'ctrl+2',
			},
			{
				id: 'Button-03',
				group: 'Button Shortcuts',
				name: `Press Button 3`,
				initialKeys: 'ctrl+3',
			},
			{
				id: 'widget-collapse',
				group: 'Widget shortcuts',
				name: 'Widget collapse',
				initialKeys: 'ctrl+k',
			},
			{
				id: 'widget-expand',
				group: 'Widget shortcuts',
				name: 'Widget expand',
				initialKeys: 'ctrl+l',
			},
			{
				id: '1',
				group: 'Shortcut category title',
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
				name: 'This shortcut can’t be deactivated by the user',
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
				name: 'Shortcut title 1: meta+1',
				initialKeys: 'meta+1',
			},
			{
				id: 'W2',
				group: 'Miscellaneous',
				name: 'Shortcut title 2: meta+2',
				initialKeys: 'meta+2',
			},
			{
				id: 'W3',
				group: 'Miscellaneous',
				name: 'Shortcut title 3',
				initialKeys: 'fn+d',
			},
			{
				id: 'W4',
				group: 'Miscellaneous',
				name: 'Shortcut title 4',
				initialKeys: 'Alt+4',
			},
			{
				id: 'W5',
				group: 'Miscellaneous',
				name: 'Shortcut title 5',
				initialKeys: 'Ctrl+5',
			},
			{
				id: 'W6',
				group: 'Miscellaneous',
				name: 'Shortcut title 6',
				initialKeys: 'Ctrl+alt+6',
			},
			{
				id: 'W7',
				group: 'Miscellaneous',
				name: 'Shortcut title 7',
				initialKeys: 'alt+shift+7',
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
				name: 'Shortcut title 10',
				initialKeys: 'meta+C',
			},
		]}
	>
		<Story />
	</KeyboardShortcutsProvider>
);

function openShortcutManager() {
	useKeyboardShortcut({
		id: 'TOGGLE_SHORTCUTS_PANEL',
		handler: () => {
			setIsOpened(isOpened => !isOpened);
		},
	});

	return null;
}

function AlertCurrentTime() {
	useKeyboardShortcut({
		id: 'C0',
		handler: () => {
			alert(`The current time is: ${new Date().toLocaleTimeString('en')}`);
		},
	});

	return null;
}

function AlertColleagueTimezone() { // currently not used
	useKeyboardShortcut({
		id: 'xxx',
		handler: () => {
			alert(`The current time is: ${new Date().toLocaleTimeString('en')}`);
		},
	});

	return null;
}

function ShortcutPressed() { // currently static defined and not working properly. TODO: accept any id and display pressed shortcut
	useKeyboardShortcut({
		id: 'C1',
		handler: () => {
			alert(`Shortcut pressed: alt + shift + a`);
		},
	});

	return null;
}

function StartVoiceRecognition() {
	useKeyboardShortcut({
		id: 'START_VOICE_SHORTCUT',
		handler: () => {
			alert(`Voicercognition started/stopped`);
		},
	});

	return null;
}

/*
function currentShortcut(shortcutId2) { // TODO: make it work
	 const { currentkeys } = useKeyboardShortcut({
		id: shortcutId2,
		 handler: () => alert('Hi user')
	});

	return (
		'currentkeys'
	)
}
*/

export const Base = ({ children = 50, ...args }: any) => {
	return (
		<div style={{ width: '90vw', height: '90vh' }}>
			<h1 style={{ color: '' }}>Shortcut Manager Prototype</h1>
			<p class="text-warning"><strong>Status: work in progress for v3.x</strong></p>
			<p>Click or focus this area first to use the available shortcuts.<br />
				If you experience a conflict with shortcuts from storybook (e.g. alt + arrow keys), please open the example canvas in a new tab.
			</p>
			<div className="p-m">
				<TButton autofocus
					tooltip={{
						content: 'Open/Close Shortcut Manager (Ctrl + h)', // TODO: make it work
						placement: 'bottomLeft',
					}}
					onClick={() => { alert('Button not functional - used for autofocus only'); openShortcutManager() }}
				>Shortcuts manager
				</TButton>
			</div>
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
					<tr><td colspan="3"><strong>Defined via shortcuts.ts</strong></td></tr>
					<tr align="left">
						<td>Open/Close shortcuts manager</td>
						<td>Ctrl + h</td>
						<td>Functional</td>
					</tr>
					<tr align="left">
						<td>Toggle Spotlight</td>
						<td>Ctrl + SPACE</td>
						<td>Not functional - opens blocking overlay</td>
					</tr>
					<tr align="left">
						<td>Enable/Disable voice commands</td>
						<td>Ctrl + Shift + 6</td>
						<td>Not functional - displays an alert.</td>
					</tr>
					<tr align="left">
						<td>&nbsp;</td>
						<td></td>
						<td></td>
					</tr>
					<tr><td colspan="3"><strong>Defined via KeyboardShortcuts.stories.tsx</strong></td></tr>
					<tr align="left"><td>Alert the current time</td><td>Ctrl + a</td><td>Functional alert. Disabled shortcut. Must be enabled to work.</td></tr>
					<tr align="left"><td>Display alert</td><td>Alt + Shift + a</td><td>Displays static alert.</td></tr>
					{[ /*
					<tr><td colspan="3"><strong>group: 'Shortcut category title'</strong></td></tr>
					<tr align="left"><td>This is a shortcut with a long title</td><td>shift+A</td><td></td></tr>
					<tr align="left"><td>Shortcut title</td><td>shift+B</td><td></td></tr>
					<tr align="left"><td>This shortcut can’t be deactivated by the user</td><td>shift+C</td><td></td></tr>
					<tr align="left"><td>This shortcut can’t be changed by the user</td><td>shift+D</td><td></td></tr>
					<tr align="left"><td>group: 'Miscellaneous'<br />
						name: 'Shortcut title 1'</td><td>meta+1</td><td></td></tr>
					<tr align="left"><td>group: 'Miscellaneous'<br />
						name: 'Shortcut title 2'</td><td>meta+2</td><td></td></tr>
					<tr align="left"><td>group: 'Miscellaneous'<br />
						name: 'Shortcut title 3'</td><td>meta+3</td><td></td></tr>
					<tr align="left"><td>group: 'Miscellaneous'<br />
						name: 'Shortcut title 4'</td><td>meta+4</td><td></td></tr>
					<tr align="left"><td>group: 'Miscellaneous'<br />
						name: 'Shortcut title 5'</td><td>meta+5</td><td></td></tr>
					<tr align="left"><td>group: 'Miscellaneous'<br />
						name: 'Shortcut title 6'</td><td>meta+6</td><td></td></tr>
					<tr align="left"><td>group: 'Miscellaneous'<br />
						name: 'Shortcut title 7'</td><td>meta+7</td><td></td></tr>
					<tr align="left"><td>group: 'Miscellaneous'<br />
						name: 'Shortcut title 8'</td><td>meta+8</td><td></td></tr>
					<tr align="left"><td>group: 'Miscellaneous'<br />
						name: 'Shortcut title 9'</td><td>meta+9</td><td></td></tr>
					<tr align="left"><td>group: 'Miscellaneous'<br />
						name: 'Shortcut title 12'</td><td>meta+C</td><td></td></tr>
					<tr align="left"><td>group: 'Miscellaneous'<br />
						name: 'Shortcut title 10'</td><td>meta+A</td><td></td></tr>
					<tr align="left"><td>group: 'Miscellaneous'<br />
						name: 'Shortcut title 11'</td><td>meta+B</td><td></td></tr>
					*/ ]}
				</tbody>
			</table>
			<AlertCurrentTime />
			<ShortcutPressed />
			<StartVoiceRecognition />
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
						Title: {title} // <span style={{ fontSize: '75%' }}>keysFocus: {keysFocus} / widget-id: {id} </span><br />
						<p>Click or focus this area first to use the available shortcuts.</p>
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
			mfeConfigUrls={['http://localhost:8080/static/shortcuts.json']} // todo: if not available error message or alert required
		>
			<pre>decorator</pre>
			<Story />
		</KeyboardShortcutsProvider>
	),
];
