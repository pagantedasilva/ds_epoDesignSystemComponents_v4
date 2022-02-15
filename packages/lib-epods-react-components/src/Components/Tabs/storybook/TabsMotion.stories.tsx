import React, { useState } from 'react';
import { Tabs, IPropTypes } from './TabsMotionDoc';
import { useStyletron } from '../../../Themes';
import { FormControl } from '../../Form-control';
import { View as Tab } from '../../Tab/view';
import { MIcon } from '../../Icon';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Textarea } from '../../Textarea';
import { Button } from '../../Button';
import { Tabs as _Tabs } from '../';

export default {
	title: 'Navigation/Tabs',
	component: Tabs,
	argTypes: {
		disabled: { table: { category: 'Theme and layout' } },
		reverse: { table: { category: 'Theme and layout' } },
		headerColor: { table: { category: 'Theme and layout' } },
		fill: { table: { category: 'Theme and layout' } },
		orientation: { table: { category: 'Theme and layout' } },
		arrows: { table: { category: 'Theme and layout' } },
		fitTabs: { table: { category: 'Theme and layout' } },
		children: { table: { category: 'Content' } },
		items: { table: { category: 'Content' } },
		activeKey: { table: { category: 'Control' } },
		initTab: { table: { category: 'Control' } },
		onChange: { table: { category: 'Events' } },
		renderAll: { table: { disable: true } },
		id: { table: { category: 'Root item properties' } },
		size: {
			table: { category: 'Layout and content' },
			control: { type: 'radio' },
			options: ['mini', 'compact', 'default', 'large'],
		},
		...getStorybookBaseTableConfig,
	},
	parameters: {
		actions: {
			//argTypesRegex: '^on.*',
			//handles: ['mouseover', 'click .btn'],
		},
		docs: {
			source: {
				// type: 'code' // It shows all code of story not only the button definition
			},
			description: {
				component: '',
			},
		},
	},
};

export const Info = (args: IPropTypes) => {
	return (
		<Tabs arrows>
			<Tab key="0" title="First">
				Content 1
			</Tab>
			<Tab key="1" title="Second">
				Content 2
			</Tab>
			<Tab key="2" title="Third">
				Content 3
			</Tab>
		</Tabs>
	);
};

export const Navigation = (args: IPropTypes) => {
	return (
		<>
			<Tabs arrows headerColor {...args}>
				<Tab title="First" artwork="warning" />
				<Tab title="Second" />
				<Tab title="Third" />
			</Tabs>
			Text after the tabs
		</>
	);
};

export const Icon = (args: IPropTypes) => {
	return (
		<Tabs>
			<Tab title="First" artwork={() => <MIcon icon="open_in_new" size="18px" />}>
				Content 1
			</Tab>
			<Tab title="Second" artwork={() => <MIcon icon="open_in_new" size="18px" />}>
				Content 2
			</Tab>
			<Tab title="Third" artwork={() => <MIcon icon="open_in_new" size="18px" />}>
				Content 3
			</Tab>
		</Tabs>
	);
};
export const HeaderColor = (args: IPropTypes) => {
	return (
		<>
			<Tabs
				items={[
					{
						value: '0',
						title: 'First',
					},
					{
						value: '1',
						title: 'Second',
					},
					{
						content: 'Content Tab Link 002',
						value: '2',
						title: 'Third',
					},
				]}
			></Tabs>
			Content out of the tab content
		</>
	);
};
export const Vertical = (args: IPropTypes) => {
	return (
		<Tabs orientation={'vertical'}>
			<Tab title="First" artwork={() => <MIcon icon="open_in_new" size="18px" />}>
				Content 1
			</Tab>
			<Tab title="Second" artwork={() => <MIcon icon="open_in_new" size="18px" />}>
				Content 2
			</Tab>
			<Tab title="Third" artwork={() => <MIcon icon="open_in_new" size="18px" />}>
				Content 3
			</Tab>
		</Tabs>
	);
};
export const Reverse = (args: IPropTypes) => {
	return (
		<Tabs reverse>
			<Tab title="First">Content 1</Tab>
			<Tab title="Second">Content 2</Tab>
			<Tab title="Third">Content 3</Tab>
		</Tabs>
	);
};
export const DefaultActive = (args: IPropTypes) => {
	return (
		<Tabs initTab={2}>
			<Tab title="First">Content 1</Tab>
			<Tab title="Second">Content 2</Tab>
			<Tab title="Third">Content 3</Tab>
		</Tabs>
	);
};
export const FillSpace = (args: IPropTypes) => {
	return (
		<Tabs fill={'fixed'}>
			<Tab title="One Flew Over the Cuckoo's Nest">Content 1</Tab>
			<Tab title="Three Billboards Outside Ebbing, Missouri">Content 2</Tab>
			<Tab title="Monty Python and the Holy Grail">Content 3</Tab>
			<Tab title="The Good, the Bad and the Ugly">Content 4</Tab>
		</Tabs>
	);
};

export const JsonDefinition = (args: IPropTypes) => {
	return (
		<Tabs
			items={[
				{
					content: 'Content Tab 0',
					value: '0',
					title: 'First',
				},
				{
					content: 'Content Tab 1',
					value: '1',
					title: 'Second',
				},
				{
					content: 'Content Tab 2',
					value: '2',
					title: 'Third',
				},
			]}
		></Tabs>
	);
};

export const fitTabs = () => {
	return (
		<Tabs fitTabs>
			<Tab title="First">Content 1</Tab>
			<Tab title="Second">Content 2</Tab>
			<Tab title="Third">Content 3</Tab>
		</Tabs>
	);
};

export const SizingOnlyWithJsonDefinition = (args: IPropTypes) => {
	return (
		<Tabs
			items={[
				{
					content: 'Content Tab 0',
					value: '0',
					title: 'First',
					// icon: () => <MIcon icon="open_in_new" />,
				},
				{
					content: 'Content Tab 1',
					value: '1',
					title: 'Second',
					icon: () => <MIcon icon="open_in_new" />,
				},
				{
					content: 'Content Tab 2',
					value: '2',
					title: 'Third',
					icon: () => <MIcon icon="open_in_new" />,
				},
			]}
			size="default"
		></Tabs>
	);
};

export const RefOverrides = () => {
	const myRef = React.createRef();
	const [value, setValue] = React.useState<any>('');

	const [css] = useStyletron();

	const f = function (k: any, v: any) {
		return k && v && typeof v !== 'number' ? '' + v : v;
	};

	return (
		<div>
			<div
				style={{
					padding: '16px',
					width: '500px',
				}}
			>
				<_Tabs
					ref={myRef}
					overrides={{
						TabHighlight: {
							style: {
								':after': {
									boxShadow: 'var(--epods--color-signal-success-icon) 0px 0px 6px -1px',
									backgroundColor: 'var(--epods--color-signal-success-border)',
									width: '10px',
									minWidth: 'none',
									maxHeight: 'none',
									height: '10px',
									borderRadius: '50%',
								},
							},
						},
						TabList: {
							style: {
								backgroundColor: 'var(--epods--color-signal-success-bg)',
							},
						},
					}}
				>
					<Tab title="First">Content 1</Tab>
					<Tab title="Second">Content 2</Tab>
					<Tab title="Third">Content 3</Tab>
				</_Tabs>
			</div>
			<div className="m-xl p-l border rounded">
				<Button
					className="mb-l"
					onClick={() => {
						setValue(
							'Check console log \n -------------------------\n ' +
							'(Ref injected via overrides) \n -------------------------\n\n ' +
							JSON.stringify(myRef, f, 4),
						);
						console.log('myRef :: ', myRef);
					}}
				>
					Press to get the REF
				</Button>
				<FormControl label="Ref result">
					<Textarea
						id="ref"
						readOnly
						value={value}
						className={`mb-l ${css({ minHeight: '200px' })}`}
					></Textarea>
				</FormControl>
				<FormControl label="Override">
					<Textarea
						id="override"
						readOnly
						className={css({ minHeight: '300px' })}
						value={JSON.stringify(
							{
								TabHighlight: {
									style: {
										':after': {
											boxShadow: 'var(--epods--color-bluegrey-500) 0px 0px 6px -1px',
											backgroundColor: 'var(--epods--color-bluegrey-500)',
											width: '10px',
											minWidth: 'none',
											maxHeight: 'none',
											height: '10px',
											borderRadius: '50%',
										},
									},
								},
								TabList: {
									style: {
										backgroundColor: 'var(--epods--color-signal-success)',
									},
								},
							},
							null,
							4,
						)}
					></Textarea>
				</FormControl>
			</div>
		</div>
	);
};
