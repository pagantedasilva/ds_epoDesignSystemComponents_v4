import React, { useState } from 'react';
import { DocTabs as Tabs, IPropTypes } from './TabsMotionDoc';
import '@epo/css-framework/lib/index.min.css';
import { useStyletron } from '../../../Themes';
import { FormControl } from '../../Form-control';
import { Tab } from '../../Tab-motion';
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
	const [value, setValue] = useState(true);
	return (
		<Tabs>
			<Tab title="First">Content 1</Tab>
			<Tab title="Second">Content 2</Tab>
			<Tab title="Third">Content 3</Tab>
		</Tabs>
	);
};
export const Icon = (args: IPropTypes) => {
	const [value, setValue] = useState(true);
	return (
		<Tabs>
			<Tab title="First" artwork={() => <MIcon icon="open_in_new" size="1.8rem" />}>
				Content 1
			</Tab>
			<Tab title="Second" artwork={() => <MIcon icon="open_in_new" size="1.8rem" />}>
				Content 2
			</Tab>
			<Tab title="Third" artwork={() => <MIcon icon="open_in_new" size="1.8rem" />}>
				Content 3
			</Tab>
		</Tabs>
	);
};
export const HeaderColor = (args: IPropTypes) => {
	const [value, setValue] = useState(true);
	return (
		<Tabs
			headerColor
			items={[
				{
					content: 'Content Tab Link 000',
					value: '0',
					title: 'First',
				},
				{
					content: 'Content Tab Link 001',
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
	);
};
export const Vertical = (args: IPropTypes) => {
	const [value, setValue] = useState(true);
	return (
		<Tabs orientation={'vertical'}>
			<Tab title="First" artwork={() => <MIcon icon="open_in_new" size="1.8rem" />}>
				Content 1
			</Tab>
			<Tab title="Second" artwork={() => <MIcon icon="open_in_new" size="1.8rem" />}>
				Content 2
			</Tab>
			<Tab title="Third" artwork={() => <MIcon icon="open_in_new" size="1.8rem" />}>
				Content 3
			</Tab>
		</Tabs>
	);
};
export const Reverse = (args: IPropTypes) => {
	const [value, setValue] = useState(true);
	return (
		<Tabs reverse>
			<Tab title="First">Content 1</Tab>
			<Tab title="Second">Content 2</Tab>
			<Tab title="Third">Content 3</Tab>
		</Tabs>
	);
};
export const DefaultActive = (args: IPropTypes) => {
	const [value, setValue] = useState(true);
	return (
		<Tabs initTab={2}>
			<Tab title="First">Content 1</Tab>
			<Tab title="Second">Content 2</Tab>
			<Tab title="Third">Content 3</Tab>
		</Tabs>
	);
};
export const FillSpace = (args: IPropTypes) => {
	const [value, setValue] = useState(true);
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
	const [value, setValue] = useState(true);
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

export const RefOverrides = () => {
	const myRef = React.createRef();
	const myIRef = React.createRef<HTMLInputElement>();
	const [value, setValue] = React.useState<any>('');
	const [svalue, setSValue] = React.useState([20]);

	const [css, theme] = useStyletron();

	const f = function(k: any, v: any) {
		return k && v && typeof v !== 'number' ? '' + v : v;
	};

	const text = 'User communication coming from the system or from another user, i.e., inbox message';

	return (
		<div>
			<div
				style={{
					padding: '1.6rem',
					width: '50rem',
				}}
			>
				<_Tabs
					ref={myRef}
					overrides={{
						TabHighlight: {
							style: {
								':after': {
									boxShadow: 'var(--epods--color-signal-success-icon) 0rem 0rem 0.6rem -0.1rem',
									backgroundColor: 'var(--epods--color-signal-success-stroke)',
									width: '1rem',
									minWidth: 'none',
									maxHeight: 'none',
									height: '1rem',
									borderRadius: '50%',
								},
							},
						},
						TabList: {
							style: {
								backgroundColor: 'var(--epods--color-signal-success)',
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
						className={`mb-l ${css({ minHeight: '20rem' })}`}
					></Textarea>
				</FormControl>
				<FormControl label="Override">
					<Textarea
						id="override"
						readOnly
						className={css({ minHeight: '30rem' })}
						value={JSON.stringify(
							{
								TabHighlight: {
									style: {
										':after': {
											boxShadow:
												'var(--epods--color-signal-success-icon) 0rem 0rem 0.6rem -0.1rem',
											backgroundColor: 'var(--epods--color-signal-success-stroke)',
											width: '1rem',
											minWidth: 'none',
											maxHeight: 'none',
											height: '1rem',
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
