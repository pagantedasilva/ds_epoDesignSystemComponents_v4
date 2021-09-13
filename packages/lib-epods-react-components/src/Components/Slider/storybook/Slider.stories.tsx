import React from 'react';
import { DocSlider as Slider } from './SliderDoc';
import { Slider as _Slider } from '../';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { Textarea } from '../../Textarea';
import { Button } from '../../Button';
import { useStyletron } from '../../../Themes';
import { FormControl } from '../../Form-control';

export default {
	title: 'Form/Slider',
	component: Slider,
	argTypes: {
		kind: { table: { category: 'Theme and layout' } },
		disabled: { table: { category: 'Theme and layout' } },
		value: { table: { category: 'Control' } },
		min: { table: { category: 'Control' } },
		max: { table: { category: 'Control' } },
		step: { table: { category: 'Control' } },
		onChange: { table: { category: 'Events' } },
		onFinalChange: { table: { category: 'Events' } },
		...getStorybookBaseTableConfig,
		id: { table: { category: 'Input item properties' } },
		...getStorybookFormTableConfig,
	},
	parameters: {
		docs: {
			description: {
				component: '',
			},
		},
	},
};

export const Default = (args: any) => {
	const [value, setValue] = React.useState([15]);
	return (
		<Slider
			{...args}
			value={value}
			onChange={({ value }) => value && setValue(value)}
			onFinalChange={({ value }) => console.log(value)}
		/>
	);
};

export const DefaultDisabled = (args: any) => {
	const [value, setValue] = React.useState([15]);
	return (
		<Slider
			{...args}
			value={value}
			disabled
			onChange={({ value }) => value && setValue(value)}
			onFinalChange={({ value }) => console.log(value)}
		/>
	);
};

export const SliderRange = (args: any) => {
	const [value, setValue] = React.useState([15, 35]);
	return (
		<Slider
			{...args}
			value={value}
			onChange={({ value }) => value && setValue(value)}
			onFinalChange={({ value }) => console.log(value)}
		/>
	);
};

export const SliderRangeDisabled = (args: any) => {
	const [value, setValue] = React.useState([15, 35]);
	return (
		<Slider
			{...args}
			value={value}
			disabled
			onChange={({ value }) => value && setValue(value)}
			onFinalChange={({ value }) => console.log(value)}
		/>
	);
};

export const Circle = (args: any) => {
	const [value, setValue] = React.useState([15]);
	return (
		<Slider
			{...args}
			value={value}
			kind="circle"
			onChange={({ value }) => value && setValue(value)}
			onFinalChange={({ value }) => console.log(value)}
		/>
	);
};

export const CircleDisabled = (args: any) => {
	const [value, setValue] = React.useState([15]);
	return (
		<Slider
			{...args}
			value={value}
			kind="circle"
			disabled
			onChange={({ value }) => value && setValue(value)}
			onFinalChange={({ value }) => console.log(value)}
		/>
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
				<_Slider
					ref={myRef}
					value={svalue}
					onChange={({ value }) => value && setSValue(value)}
					onFinalChange={({ value }) => console.log(svalue)}
					step={20}
					overrides={{
						Root: {
							style: {
								background: 'linear-gradient(to right, transparent calc(100% - 0.2rem), #aaaaaa 0)',
								backgroundSize: 'calc((100% - 4 * 0.2rem)/5 + 0.2rem) 100%',
								padding: 0,
							},
						},
						Track: {
							style: {
								paddingLeft: 0,
								paddingRight: 0,
							},
						},
					}}
				/>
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
								Root: {
									style: {
										background:
											'linear-gradient(to right, transparent calc(100% - 0.2rem), #aaaaaa 0)',
										backgroundSize: 'calc((100% - 4 * 0.2rem)/5 + 0.2rem) 100%',
										padding: 0,
									},
								},
								Track: {
									style: {
										paddingLeft: 0,
										paddingRight: 0,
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
