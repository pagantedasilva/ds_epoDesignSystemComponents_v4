import React from 'react';
import { useKeyboardShortcut } from '../KeyboardShortcuts/hooks/useKeyboardShortcut';
import { KeyboardShortcutsProvider } from '../KeyboardShortcuts/KeyboardShortcutsProvider';
import { SHORTCUT_PANEL_SHORTCUT, SHORTCUT_SPOTLIGHT_SHORTCUT } from '../KeyboardShortcuts/shortcuts';
import { Button } from '../../Components/Button';
import { ButtonGroup, MODE } from 'baseui/button-group';
import useId from 'react-use-uuid';
import { styled } from 'baseui';
import { focusRing, focusRingOutline } from '../../Themes/base/focusRing';

export default {
	title: 'Experimental/FlexLayoutFocusManager',
	argTypes: {},
	parameters: {
		layout: 'full',
		docs: {
			description: {
				component: '',
			},
		},
	},
};

const withProvider = Story => (
	<KeyboardShortcutsProvider
		allShortcuts={[
			SHORTCUT_PANEL_SHORTCUT,
			SHORTCUT_SPOTLIGHT_SHORTCUT,
			{
				id: 'flex-move-next',
				name: `Move Next Widget`,
				group: 'Flex Layout',
				initialKeys: 'alt+right',
				isLocal: true,
			},
			{
				id: 'flex-move-previous',
				name: `Move Previous Widget`,
				group: 'Flex Layout',
				initialKeys: 'alt+left',
				isLocal: true,
			},
			{
				id: 'flex-move-first',
				name: `Move First Widget`,
				group: 'Flex Layout',
				initialKeys: 'alt+home',
				isLocal: true,
			},
			{
				id: 'flex-move-last',
				name: `Move Previous Widget`,
				group: 'Flex Layout',
				initialKeys: 'alt+i',
				isLocal: true,
			},
			{
				id: 'flex-move-last-focused',
				name: `Move Last Focused Widget`,
				group: 'Flex Layout',
				initialKeys: 'alt+z',
			},
			{
				id: 'flex-widget-0',
				name: `Widget Focus Shortcuts`,
				group: 'Flex Layout',
				initialKeys: 'alt+0',
			},
			{
				id: 'flex-widget-1',
				name: `Focus Widget 1`,
				group: 'Flex Layout',
				initialKeys: 'alt+1',
				isLocal: true,
			},
			{
				id: 'flex-widget-2',
				name: `Focus Widget 2`,
				group: 'Flex Layout',
				initialKeys: 'alt+2',
				isLocal: true,
			},
			{
				id: 'flex-widget-3',
				name: `Focus Widget 3`,
				group: 'Flex Layout',
				initialKeys: 'alt+3',
				isLocal: true,
			},
			{
				id: 'flex-widget-4',
				name: `Focus Widget 4`,
				group: 'Flex Layout',
				initialKeys: 'alt+4',
				isLocal: true,
			},
			{
				id: 'flex-widget-5',
				name: `Focus Widget 5`,
				group: 'Flex Layout',
				initialKeys: 'alt+5',
				isLocal: true,
			},
			{
				id: 'flex-widget-6',
				name: `Focus Widget 6`,
				group: 'Flex Layout',
				initialKeys: 'alt+6',
				isLocal: true,
			},
			{
				id: 'flex-widget-7',
				name: `Focus Widget 7`,
				group: 'Flex Layout',
				initialKeys: 'alt+7',
				isLocal: true,
			},
			{
				id: 'flex-widget-8',
				name: `Focus Widget 8`,
				group: 'Flex Layout',
				initialKeys: 'alt+8',
				isLocal: true,
			},
			{
				id: 'flex-widget-9',
				name: `Focus Widget 9`,
				group: 'Flex Layout',
				initialKeys: 'alt+9',
				isLocal: true,
			},
			{
				id: 'flex-widget-main',
				name: `Focus Main Widget`,
				group: 'Flex Layout',
				initialKeys: 'alt+m',
			},
			{
				id: 'flex-widget-document',
				name: `Focus Document Widget`,
				group: 'Flex Layout',
				initialKeys: 'alt+d',
			},
		]}
	>
		<Story />
	</KeyboardShortcutsProvider>
);

const WidgetComponent = styled('div', {
	':focus-within': {
		...focusRingOutline,
		outlineWidth: '5px !important',
	},
	':focus': {
		outline: 'none',
	},
});

const Widget: React.FC<{
	index: number;
	area: number;
	name?: string;
	setShowWidgetKeyboardMap?: (val: boolean) => void;
}> = props => {
	const id = useId();

	const showWidgetKeyboardMap = useShowWidgetKeyboardMap();
	const { keys: indexKeys } = useKeyboardShortcut({
		id: `flex-widget-${props.index}`,
	});
	let nameKeys: string | null = null;
	const ref = React.useRef<HTMLElement>();
	if (props.name) {
		// eslint-disable-next-line react-hooks/rules-of-hooks
		const { keys: _nameKeys } = useKeyboardShortcut({
			id: `flex-widget-${props.name}`,
			handler: () => {
				if (ref.current) {
					ref.current.focus();
					props.setShowWidgetKeyboardMap(false);
				}
			},
		});
		nameKeys = _nameKeys;
	}

	const { lastFocusedWidgetId, setLastFocusedWidgetId } = useLastFocusedWidget();

	return (
		<WidgetComponent
			id={id}
			ref={ref}
			data-epo="widget"
			onBlur={e => {
				if (!e.currentTarget.contains(e.relatedTarget)) {
					setLastFocusedWidgetId(ref.current.id);
				}
			}}
			data-widget-index={props.index}
			{...(props.name ? { 'data-widget-name': props.name } : {})}
			tabIndex={0}
			className="d-flex flex-column p-s"
			style={{
				gridArea: `area${props.area}`,
				background: '#ddd',
				position: 'relative',
			}}
		>
			{showWidgetKeyboardMap ? (
				<div
					style={{
						position: 'absolute',
						top: 0,
						bottom: 0,
						left: 0,
						right: 0,
						zIndex: 999,
						background: '#444',
						color: '#ddd',
						display: 'flex',
						flexDirection: 'column',
						alignItems: 'center',
						justifyContent: 'center',
					}}
				>
					<span
						style={{
							background: '#ddd',
							color: '#444',
							padding: '4px 6px',
							borderRadius: '4px',
							margin: '10px',
						}}
					>
						{indexKeys}
					</span>
					{nameKeys ? (
						<span
							style={{
								background: '#ddd',
								color: '#444',
								padding: '4px 6px',
								borderRadius: '4px',
								margin: '10px',
							}}
						>
							{nameKeys}
						</span>
					) : null}
				</div>
			) : null}
			<div className="bg-white">Header</div>
			<div
				className="flex-grow-1 my-s d-flex flex-column justify-content-center align-items-center"
				style={{
					background: lastFocusedWidgetId === id ? 'rgba(0, 255, 0, 0.1)' : '#fff',
				}}
			>
				{props.children}
			</div>
			<div className="bg-white">Footer</div>
		</WidgetComponent>
	);
};

const ShowWidgetKeyboardMapContext = React.createContext<boolean>(false);
function useShowWidgetKeyboardMap() {
	const context = React.useContext(ShowWidgetKeyboardMapContext);

	if (context === undefined) {
		throw new Error('useShowWidgetKeyboardMap must be used within a ShowWidgetKeyboardMapContext.Provider');
	}

	return context;
}

function useLastFocusedWidget() {
	const context = React.useContext(LastFocusedWidgetContext);

	if (context === undefined) {
		throw new Error('useLastFocusedWidget must be used within a LastFocusedWidgetContext.Provider');
	}

	return context;
}

const LastFocusedWidgetContext = React.createContext<{
	setLastFocusedWidgetId: (id: string) => void;
	lastFocusedWidgetId: string | null;
}>(null);

export function FlexLayoutDemo() {
	const flexRef = React.useRef();
	const [template, setTemplate] = React.useState(1);
	const [showWidgetKeyboardMap, setShowWidgetKeyboardMap] = React.useState(false);
	const [lastFocusedWidgetId, setLastFocusedWidgetId] = React.useState<string | null>(null);

	useKeyboardShortcut({
		id: 'flex-move-last-focused',
		handler: () => {
			if (lastFocusedWidgetId) {
				document.getElementById(lastFocusedWidgetId)?.focus();
			}
		},
		deps: [lastFocusedWidgetId],
	});

	useKeyboardShortcut({
		id: 'flex-move-previous',
		focusedScope: flexRef,
		handler: () => {
			const current = document.activeElement;
			const closest = current.closest('[data-epo="widget"]');
			const container = current.closest('[data-epo="widget-container"]');
			const allWidgets = container.querySelectorAll('[data-epo="widget"]');

			if (allWidgets.length === 0) {
				return;
			}

			let previous: HTMLElement | null;

			for (let i = 0; i < allWidgets.length; ++i) {
				const widget = allWidgets[i];
				if (widget === closest && i > 0) {
					previous = allWidgets[i - 1] as HTMLElement;
					break;
				}
			}

			if (previous) {
				previous.focus();
			} else {
				(allWidgets[allWidgets.length - 1] as HTMLElement)?.focus();
			}
		},
	});

	useKeyboardShortcut({
		id: 'flex-move-next',
		focusedScope: flexRef,
		handler: () => {
			const current = document.activeElement;
			const closest = current.closest('[data-epo="widget"]');
			const container = current.closest('[data-epo="widget-container"]');
			const allWidgets = container.querySelectorAll('[data-epo="widget"]');
			if (allWidgets.length === 0) {
				return;
			}

			let next: HTMLElement | null;

			for (let i = 0; i < allWidgets.length; ++i) {
				const widget = allWidgets[i];
				if (widget === closest && i < allWidgets.length - 1) {
					next = allWidgets[i + 1] as HTMLElement;
					break;
				}
			}

			if (next) {
				next.focus();
			} else {
				(allWidgets[0] as HTMLElement)?.focus();
			}
		},
	});

	useKeyboardShortcut({
		id: 'flex-move-first',
		focusedScope: flexRef,
		handler: () => {
			const current = document.activeElement;
			const container = current.closest('[data-epo="widget-container"]');
			const allWidgets = container.querySelectorAll('[data-epo="widget"]');
			if (allWidgets.length === 0) {
				return;
			}

			const first = allWidgets[0] as HTMLElement;
			first.focus();
		},
	});

	useKeyboardShortcut({
		id: 'flex-move-last',
		focusedScope: flexRef,
		handler: () => {
			const current = document.activeElement;
			const container = current.closest('[data-epo="widget-container"]');
			const allWidgets = container.querySelectorAll('[data-epo="widget"]');
			if (allWidgets.length === 0) {
				return;
			}

			const last = allWidgets[allWidgets.length - 1] as HTMLElement;
			last.focus();
		},
	});

	useKeyboardShortcut({
		id: 'flex-widget-0',
		handler: () => {
			setShowWidgetKeyboardMap(value => !value);
		},
	});

	for (let i = 1; i <= 9; i++) {
		// eslint-disable-next-line react-hooks/rules-of-hooks
		useKeyboardShortcut({
			id: `flex-widget-${i}`,
			focusedScope: flexRef,
			handler: () => {
				const current = document.activeElement;
				const container = current.closest('[data-epo="widget-container"]');
				const el = container.querySelector(`[data-widget-index="${i}"]`);
				if (el) {
					(el as HTMLElement).focus();
					setShowWidgetKeyboardMap(false);
				}
			},
		});
	}

	return (
		<LastFocusedWidgetContext.Provider
			value={{
				lastFocusedWidgetId,
				setLastFocusedWidgetId,
			}}
		>
			<ShowWidgetKeyboardMapContext.Provider value={showWidgetKeyboardMap}>
				<style>
					{`
      [data-epo="widget-container"] {
        display: grid;
        grid-template-columns: 1fr 1fr 1fr;
        grid-template-rows: 1fr 1fr 1fr;
        gap: 10px;
        padding: 10px;
      }
      [data-epo="widget-container"][data-template="1"] {
        grid-template-areas:
          "area1 area3 area4"
          "area1 area3 area5"
          "area2 area3 area6";
      }
      [data-epo="widget-container"][data-template="2"] {
        grid-template-areas:
          "area1 area2 area3"
          "area1 area2 area3"
          "area4 area5 area6";
      }
      `}
				</style>
				<div ref={flexRef} data-epo="widget-container" data-template={template} className="vw-100 vh-100">
					<Widget index={1} area={1} setShowWidgetKeyboardMap={setShowWidgetKeyboardMap}>
						<span style={{ fontSize: '30px', fontWeight: 'bold', display: 'block', margin: '10px' }}>
							1
						</span>
						<h2>Choose Panel Layout</h2>
						<ButtonGroup
							mode={MODE.radio}
							selected={[template - 1]}
							onClick={(_event, index) => {
								setTemplate(index + 1);
							}}
						>
							<Button>Template 1</Button>
							<Button>Template 2</Button>
						</ButtonGroup>
						<h3>Widget shortcuts</h3>
						<table vertical-align="left">
							<thead>
								<tr align="left">
									<th>Function</th>
									<th width="105px">Shortcut</th>
									<th>Comment</th>
								</tr>
							</thead>
							<tbody>
								<tr align="left">
									<td>Focus Shortcuts</td>
									<td>Alt + 0</td>
									<td>Toggles display of available widget focus shortcuts</td>
								</tr>
								<tr align="left">
									<td>Focus Widget</td>
									<td>Alt + number</td>
									<td>Widget numbers: 1 to 6</td>
								</tr>
								<tr align="left">
									<td>Focus Main Widget</td>
									<td>Alt + m</td>
									<td></td>
								</tr>
								<tr align="left">
									<td>Focus Document Widget</td>
									<td>Alt + d</td>
									<td></td>
								</tr>
							</tbody>
						</table>
					</Widget>
					<Widget index={2} area={2} setShowWidgetKeyboardMap={setShowWidgetKeyboardMap}>
						<span style={{ fontSize: '30px', fontWeight: 'bold', display: 'block', margin: '10px' }}>
							2
						</span>
						<div>
							<Button>A Button</Button>
						</div>
					</Widget>
					<Widget index={3} area={3} name="main" setShowWidgetKeyboardMap={setShowWidgetKeyboardMap}>
						<span style={{ fontSize: '30px', fontWeight: 'bold', display: 'block', margin: '10px' }}>
							3
						</span>
						<p>Click or focus a widget first to use the available shortcuts.</p>
						<h3>General shortcuts</h3>
						<table vertical-align="left">
							<thead>
								<tr align="left">
									<th>Function</th>
									<th width="105px">Shortcut</th>
									<th width="210px">Comment</th>
								</tr>
							</thead>
							<tbody>
								<tr align="left">
									<td>Shortcuts manager</td>
									<td>Ctrl + h</td>
									<td>Functional</td>
								</tr>
								<tr align="left">
									<td>Spotlight</td>
									<td>Ctrl + SPACE</td>
									<td>Partially functional - enter "Focus".</td>
								</tr>
								<tr align="left">
									<td>Voice commands</td>
									<td>Ctrl + Shift + 6</td>
									<td>Not functional - displays an alert.</td>
								</tr>
							</tbody>
						</table>
						<div
							style={{
								width: '80%',
								marginLeft: '10%',
								marginRight: '10%',
								background: 'rgba(255, 0, 0, 0.2)',
								textAlign: 'center',
								height: '60%',
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'center',
								color: '#444',
								fontSize: '40px',
							}}
						>
							Main Widget
						</div>
					</Widget>
					<Widget index={4} area={4} setShowWidgetKeyboardMap={setShowWidgetKeyboardMap}>
						<span style={{ fontSize: '30px', fontWeight: 'bold', display: 'block', margin: '10px' }}>
							4
						</span>
						<div>
							<Button>A Button</Button>
						</div>
						<h3>Widget shortcuts</h3>
						<table vertical-align="left">
							<thead>
								<tr align="left">
									<th>Function</th>
									<th width="105px">Shortcut</th>
									<th width="210px">Comment</th>
								</tr>
							</thead>
							<tbody>

								<tr align="left">
									<td>Move focus to next Widget</td>
									<td>Alt →</td>
									<td></td>
								</tr>
								<tr align="left">
									<td>Move focus to previous Widget</td>
									<td>Alt ←</td>
									<td></td>
								</tr>
								<tr align="left">
									<td>Move focus to first Widget</td>
									<td>Alt Home</td>
									<td></td>
								</tr>
								<tr align="left">
									<td>Move focus to last Widget</td>
									<td>Alt I</td>
									<td>Alt + i</td>
								</tr>
								<tr align="left">
									<td>Undo focus change</td>
									<td>Alt Z</td>
									<td>Move focus to widget which had focus before. Conflicts with nVidia Panel.</td>
								</tr>
							</tbody>
						</table>
					</Widget>
					<Widget index={5} area={5} setShowWidgetKeyboardMap={setShowWidgetKeyboardMap}>
						<span style={{ fontSize: '30px', fontWeight: 'bold', display: 'block', margin: '10px' }}>
							5
						</span>
						<div>
							<Button>A Button</Button>
						</div>
					</Widget>
					<Widget index={6} area={6} name="document" setShowWidgetKeyboardMap={setShowWidgetKeyboardMap}>
						<span style={{ fontSize: '30px', fontWeight: 'bold', display: 'block', margin: '10px' }}>
							6
						</span>
						<div
							style={{
								width: '80%',
								marginLeft: '10%',
								marginRight: '10%',
								background: 'rgba(255, 0, 0, 0.2)',
								textAlign: 'center',
								height: '60%',
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'center',
								color: '#444',
								fontSize: '40px',
							}}
						>
							Document Widget
						</div>
					</Widget>
				</div>
			</ShowWidgetKeyboardMapContext.Provider>
		</LastFocusedWidgetContext.Provider>
	);
}
FlexLayoutDemo.decorators = [withProvider];
