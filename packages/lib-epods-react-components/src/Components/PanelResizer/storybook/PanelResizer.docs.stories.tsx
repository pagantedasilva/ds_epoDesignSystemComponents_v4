import { ArgsTable, Primary, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import React, { useState, useMemo } from 'react';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { examplesJson, infoDescription } from './config/DocsConfig';
import PanelResizer from '../component/PanelResizer/PanelResizer';
import { useStyletron } from 'baseui';
import { Slider, SliderProps } from '../../Slider';
import { Toggle } from '../../Toggle';
import { Button } from '../../Button';

export default {
	title: 'Navigation/PanelResizer',
	component: PanelResizer,
	argTypes: {
		activeItemId: { description: 'Item identifier of active tab.' },
		dropdownOptions: { description: 'JSON to configure the actions of each tab.' },
		contextMenuOptions: { description: 'JSON to configure the actions of each tab.' },
		allowCreate: { description: 'Flag to show or hide the create new tab button.' },
		allowEdit: { description: 'Flag to allow tab name changes.' },
		allowDnd: { description: 'Flag to allow tab order changes.' },
		items: { description: 'JSON to configure the tabs.' },
		createTab: {
			description:
				"This method is called when 'New Tab' button is pressed. It should update 'items' property with the new tab.",
		},
		activateTab: {
			description:
				"This method is called when user activates a different tab. It should update the 'activeItemId'.",
		},
		swapTabs: {
			description:
				"This method is called when user changes the tabs order. It should update 'items' property with the new order.",
		},
		onDropdownAction: {
			description:
				'This method is called when user performs an action in a tab. It receives as argument the action itself and the tab identifier.',
		},
		size: {
			description: 'Defines the size of the component based on a list of presets',
			table: {
				category: 'Theme and layout',
				type: {
					summary: '"mini" | "compact" | "default"',
				},
				defaultValue: {
					summary: 'default',
				},
			},
			control: {
				type: 'select',
				options: ['mini', 'compact', 'default'],
			},
		},
		phantomTabs: { description: 'Allows to select between the default solid tabs or phantom styled tabs' },
		contextMenuOnlyOnActive: { description: 'Disables the right click context menu on non active tabs.' },
		truncateText: { description: 'Limits the text size to 150px and truncates it on overflow.' },
		showOptions: {
			description: 'Set the display property of the handle dropdown button.',
		},
	},
	args: {
		activeItemId: '1',
		allowCreate: true,
		allowEdit: true,
		allowDnd: true,
		items: [
			{
				id: '0',
				name: 'D',
			},
			{
				id: '1',
				name: 'Drawer name',
			},
		],
		size: 'default',
	},
	parameters: {
		...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, {}),
	},
};

const generateRandomData = count => {
	const data = [];
	for (let i = 0; i < count; i++) {
		const id = i.toString();
		let name = '';
		// Generate random number between 0 and 1
		const probability = Math.random();
		if (probability <= 0.3) {
			// 30% probability for a single character item
			name = 'x';
		} else {
			// 70% probability for generating a random length between 1 and 35
			const nameLength = Math.floor(Math.random() * 35) + 1;
			for (let j = 0; j < nameLength; j++) {
				name += 'x';
			}
		}
		data.push({ id, name });
	}
	return data;
};

export const PlaygroundLite = (args: any) => {
	const [css] = useStyletron();

	const [overrideCurrentBreakpoint, setOverrideCurrentBreakpoint] = useState([0]);
	const [numberOfItems, setNumberOfItems] = useState([5]);
	const [isChecked, setChecked] = React.useState(false);

	const randomData = useMemo(() => generateRandomData(100), []);

	return (
		<div className={css({ height: '600px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' })}>
			{/* Controls */}
			<div className={css({ maxWidth: '500px', justifyContent: 'center' })}>
				<h2>Number of items</h2>
				<div className={css({ display: 'flex' })}>
					<Button
						className={css({ width: '200px' })}
						theme="primary"
						onClick={() => setNumberOfItems(prevValue => [prevValue[0] - 1])}
					>
						- Drawer
					</Button>
					<Slider
						{...args}
						value={numberOfItems}
						onChange={({ value }) => value && setNumberOfItems(value)}
						onFinalChange={({ value }) => setNumberOfItems(value)}
						min={0}
						max={30}
						step={1}
					/>
					<Button
						className={css({ width: '300px' })}
						theme="primary"
						onClick={() => setNumberOfItems(prevValue => [prevValue[0] + 1])}
					>
						+ Drawer
					</Button>
				</div>

				<h2>Breakpoint</h2>
				<Toggle
					{...args}
					className={args.justifyContentBetween ? 'justify-content-between w100 d-flex' : 'd-flex'}
					checked={isChecked}
					innerLabels={['Yes', 'No']}
					onChange={(e: any) => setChecked(e.target.checked)}
				>
					Override breakpoint
				</Toggle>
				{isChecked && (
					<Slider
						{...args}
						value={overrideCurrentBreakpoint}
						onChange={({ value }) => value && setOverrideCurrentBreakpoint(value)}
						onFinalChange={({ value }) => setOverrideCurrentBreakpoint(value)}
						min={0}
						max={5}
						step={1}
					/>
				)}
			</div>
			{/* End of controls */}

			<div className={css({ display: 'flex', width: '100%', alignItems: 'start' })}>
				<PanelResizer
					items={randomData.slice(0, numberOfItems[0])}
					currentBreakpoint={isChecked ? overrideCurrentBreakpoint[0] : undefined}
				/>
			</div>
		</div>
	);
};
