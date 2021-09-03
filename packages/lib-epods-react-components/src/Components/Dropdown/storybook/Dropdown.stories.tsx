import React, { useState } from 'react';
import { FormControl } from '../../Form-control';
import { DocDropdown as Dropdown, IPropTypes } from './DropdownDoc';
import { Dropdown as DropdownWC } from '../';

import { MIcon } from '../../Icon';
import { useStyletron } from '../../../Themes';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { Value } from '../types';
import { Textarea } from '../../Textarea';
import { Button } from '../../Button';

import { Dropdown as BaseDropdown } from '../base';

export default {
	title: 'Form/Dropdown',
	component: Dropdown,
	argTypes: {
		preset: { table: { category: 'Theming and layout' } },
		error: { table: { category: 'Theming and layout' } },
		positive: { table: { category: 'Theming and layout' } },
		disabled: { table: { category: 'Theming and layout' } },
		readOnly: { table: { category: 'Theming and layout' } },
		placeholder: { table: { category: 'Theming and layout' } },
		textMultiSummary: { table: { category: 'Theming and layout' } },
		size: { table: { category: 'Theming and layout' } },
		clearable: { table: { category: 'Theming and layout' } },
		isLoading: { table: { category: 'Theming and layout' } },
		maxDropdownHeight: { table: { category: 'Theming and layout' } },
		itemBefore: { table: { category: 'Theming and layout' } },
		itemAfter: { table: { category: 'Theming and layout' } },
		icon: { table: { category: 'Theming and layout' } },
		autoFocus: { table: { category: 'Interaction' } },
		backspaceRemoves: { table: { category: 'Interaction' } },
		closeOnSelect: { table: { category: 'Interaction' } },
		creatable: { table: { category: 'Interaction' } },
		deleteRemoves: { table: { category: 'Interaction' } },
		openOnClick: { table: { category: 'Interaction' } },
		escapeClearsValue: { table: { category: 'Interaction' } },
		startOpen: { table: { category: 'Interaction' } },
		multi: { table: { category: 'Interaction' } },
		noResultsMsg: { table: { category: 'Interaction' } },
		searchable: { table: { category: 'Interaction' } },
		type: { table: { category: 'Interaction' } },
		badge: { table: { category: 'Interaction' } },
		getOptionLabel: { table: { category: 'Events' } },
		getValueLabel: { table: { category: 'Events' } },
		onBlur: { table: { category: 'Events' } },
		onBlurResetsInput: { table: { category: 'Events' } },
		onChange: { table: { category: 'Events' } },
		onFocus: { table: { category: 'Events' } },
		onInputChange: { table: { category: 'Events' } },
		onCloseResetsInput: { table: { category: 'Events' } },
		onSelectResetsInput: { table: { category: 'Events' } },
		onOpen: { table: { category: 'Events' } },
		onClose: { table: { category: 'Events' } },
		mountNode: { table: { category: 'Control' } },
		options: { table: { category: 'Control' } },
		required: { table: { category: 'Control' } },
		value: { table: { category: 'Control' } },
		filterOptions: { table: { category: 'Control' } },
		filterOutSelected: { table: { category: 'Control' } },
		labelKey: { table: { category: 'Control' } },
		valueKey: { table: { category: 'Control' } },
		backspaceClearsInputValue: { table: { category: 'Control' } },
		...getStorybookBaseTableConfig,
		id: { table: { category: 'Input item properties' } },
		name: { table: { category: 'Input item properties' } },
		controlRef: { table: { category: 'Input item properties' } },
		...getStorybookFormTableConfig,
		PopoverProps: { table: { category: 'Subcomponents properties' } },
		PopoverBodyProps: { table: { category: 'Subcomponents properties' } },
		ControlContainerStyle: { table: { category: 'Subcomponents properties' } },
		DropdownContainerStyle: { table: { category: 'Subcomponents properties' } },
	},
	parameters: {
		docs: {
			source: {
				type: 'code', // It shows all code of story not only the button definition
			},
			description: {
				component: '',
			},
		},
	},
};

export const BaseComponent = (args: IPropTypes) => {
	const [value, setValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);
	const [css, theme] = useStyletron();
	return (
		<FormControl
			caption="Optional help text"
			label={
				<>
					<span>Dropdown component only with DS styling (no custom logic)</span>
				</>
			}
		>
			<BaseDropdown
				id="epo-dropdown-97586"
				value={value}
				onChange={params => setValue(params.value)}
				options={options}
			/>
		</FormControl>
	);
};

export const RefBaseOverrides = () => {
	const [isOpen, setIsOpen] = useState(false);
	const myRef = React.createRef();
	const [dvalue, setDValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);
	const [value, setValue] = useState<any>('');

	const [css, theme] = useStyletron();

	const f = function(k: any, v: any) {
		return k && v && typeof v !== 'number' ? '' + v : v;
	};

	return (
		<div>
			<div
				style={{
					width: '60rem',
					padding: '1.6rem',
				}}
			>
				<BaseDropdown
					ref={myRef}
					id="epo-dropdown-97586"
					value={value}
					onChange={params => setValue(params.value)}
					options={options}
				/>
			</div>
			<div className="m-xl p-l border rounded">
				<Button
					className="mb-l"
					onClick={() => {
						setIsOpen(true);
						setValue('Check console log \n -------------------------\n\n ' + JSON.stringify(myRef, f, 4));
						console.log('myRef :: ', myRef);
					}}
				>
					Press to get the REF
				</Button>
				<h4>Ref result</h4>
				<Textarea readOnly value={value} className={`mb-l ${css({ minHeight: '20rem' })}`}></Textarea>
				<h4>Override</h4>
				<Textarea
					readOnly
					className={css({ minHeight: '30rem' })}
					value={JSON.stringify(
						{
							ControlContainer: {
								style: {
									backgroundColor: 'var(--epods--color-primary)',
									color: 'white',
								},
							},
						},
						null,
						4,
					)}
				></Textarea>
			</div>
		</div>
	);
};

export const Info = (args: IPropTypes) => {
	const [value, setValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);
	const [css, theme] = useStyletron();
	return (
		<FormControl
			caption="Optional help text"
			label={
				<>
					Dropdown example <span className="regular">(optional)</span>
				</>
			}
		>
			<Dropdown
				className={css({ maxWidth: '40rem' })}
				id="epo-dropdown-97586"
				value={value}
				onChange={params => setValue(params.value)}
				options={options}
			></Dropdown>
		</FormControl>
	);
};
const options = [
	{ label: 'AntiqueWhite', id: '#FAEBD7' },
	{ label: 'Aqua', id: '#00FFFF' },
	{ label: 'Aquamarine', id: '#7FFFD4' },
	{ label: 'Azure', id: '#F0FFFF' },
	{ label: 'Beige', id: '#F5F5DC' },
];

export const PresetSelect = (args: IPropTypes) => {
	const [value, setValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);
	return (
		<div style={{ width: '40rem' }}>
			<FormControl label="Dropdown select">
				<Dropdown
					id="epo-dropdown-97586"
					name="epo-dropdown-97586"
					preset={'select'}
					value={value}
					onChange={params => setValue(params.value)}
					options={[
						{ label: 'AntiqueWhite', id: '#FAEBD7' },
						{ label: 'Aqua', id: '#00FFFF' },
						{ label: 'Aquamarine', id: '#7FFFD4' },
						{ label: 'Azure', id: '#F0FFFF' },
						{ label: 'Beige', id: '#F5F5DC' },
					]}
				/>
			</FormControl>
		</div>
	);
};
export const PresetCombo = (args: IPropTypes) => {
	const [value, setValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);
	const ref = React.useRef(null);

	return (
		<div style={{ width: '40rem' }}>
			<FormControl label="Dropdown combo">
				<Dropdown
					id="epo-dropdown-97586"
					name="epo-dropdown-97586"
					preset={'combo'}
					placeholder="Placeholder..."
					value={value}
					onChange={params => setValue(params.value)}
					root-ref={ref}
					options={[
						{ label: 'AntiqueWhite', id: '#FAEBD7' },
						{ label: 'Aqua', id: '#00FFFF' },
						{ label: 'Aquamarine', id: '#7FFFD4' },
						{ label: 'Azure', id: '#F0FFFF' },
						{ label: 'Beige', id: '#F5F5DC' },
					]}
				/>
			</FormControl>
		</div>
	);
};
export const PresetMulti = (args: IPropTypes) => {
	const [value, setValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);
	return (
		<div style={{ width: '40rem' }}>
			<FormControl label="Dropdown multi-select">
				<Dropdown
					id="epo-dropdown-97586"
					name="epo-dropdown-97586"
					preset={'multi'}
					value={value}
					onChange={params => setValue(params.value)}
					options={[
						{ label: 'AntiqueWhite', id: '#FAEBD7' },
						{ label: 'Aqua', id: '#00FFFF' },
						{ label: 'Aquamarine', id: '#7FFFD4' },
						{ label: 'Azure', id: '#F0FFFF' },
						{ label: 'Beige', id: '#F5F5DC' },
					]}
				/>
			</FormControl>
		</div>
	);
};
export const PresetMultiTags = (args: IPropTypes) => {
	const [value, setValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);
	return (
		<div style={{ width: '40rem' }}>
			<FormControl label="Dropdown multi-select with tags">
				<Dropdown
					id="epo-dropdown-97586"
					name="epo-dropdown-97586"
					preset={'multi-tags'}
					placeholder="Placeholder..."
					value={value}
					onChange={params => setValue(params.value)}
					options={[
						{ label: 'AntiqueWhite', id: '#FAEBD7' },
						{ label: 'Aqua', id: '#00FFFF' },
						{ label: 'Aquamarine', id: '#7FFFD4' },
						{ label: 'Azure', id: '#F0FFFF' },
						{ label: 'Beige', id: '#F5F5DC' },
					]}
				/>
			</FormControl>
		</div>
	);
};
export const MultiSearch = (args: IPropTypes) => {
	const [value, setValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);
	return (
		<div style={{ width: '40rem' }}>
			<FormControl label="Dropdown multi-select with tags">
				<Dropdown
					id="epo-dropdown-97586"
					name="epo-dropdown-97586"
					multi
					placeholder="Placeholder..."
					creatable
					type="search"
					value={value}
					onChange={params => setValue(params.value)}
					options={[
						{ label: 'AntiqueWhite', id: '#FAEBD7' },
						{ label: 'Aqua', id: '#00FFFF' },
						{ label: 'Aquamarine', id: '#7FFFD4' },
						{ label: 'Azure', id: '#F0FFFF' },
						{ label: 'Beige', id: '#F5F5DC' },
					]}
				/>
			</FormControl>
		</div>
	);
};

export const ItemBeforeDependingOnStatus = (args: IPropTypes) => {
	const [value, setValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);
	const beforeOptions = {
		default: (
			<span style={{ paddingRight: '0.8rem' }}>
				<MIcon icon="check" color="transparent" />
			</span>
		),
		selected: (
			<span style={{ paddingRight: '0.8rem' }}>
				<MIcon icon="check" color="var(--epods--color-text-primary-action)" />
			</span>
		),
	};
	return (
		<div style={{ width: '40rem' }}>
			<FormControl
				caption="Optional help text"
				label={
					<>
						Dropdown example <span className="regular">(optional)</span>
					</>
				}
			>
				<Dropdown
					labelKey="label"
					valueKey="id"
					searchable={false}
					clearable={false}
					itemBefore={beforeOptions}
					value={value}
					onChange={params => setValue(params.value)}
					options={[
						{ label: 'AntiqueWhite', id: '#FAEBD7' },
						{ label: 'Aqua', id: '#00FFFF' },
						{ label: 'Aquamarine', id: '#7FFFD4' },
						{ label: 'Azure', id: '#F0FFFF' },
						{ label: 'Beige', id: '#F5F5DC' },
					]}
				/>
			</FormControl>
		</div>
	);
};

export const ItemBeforeDependingOnLabelInfo = (args: IPropTypes) => {
	const [value, setValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);

	const beforeOptions = (color: string) => {
		return {
			marginRight: '0.8rem',
			height: '1.6rem',
			width: '1.6rem',
			borderRadius: '0.4rem',
			display: 'inline-block',
			backgroundColor: color,
			border: '0.1rem solid #999',
		};
	};
	return (
		<div style={{ width: '40rem' }}>
			<FormControl
				caption="Optional help text"
				label={
					<>
						Dropdown example <span className="regular">(optional)</span>
					</>
				}
			>
				<Dropdown
					options={[
						{
							label: 'BAliceBlue',
							id: '#F0F8FF',
							before: <span style={beforeOptions('#F0F8FF')}></span>,
						},
						{
							label: 'AntiqueWhite',
							id: '#FAEBD7',
							before: <span style={beforeOptions('#FAEBD7')}></span>,
						},
						{ label: 'Aqua', id: '#00FFFF', before: <span style={beforeOptions('#00FFFF')}></span> },
						{ label: 'Aquamarine', id: '#7FFFD4', before: <span style={beforeOptions('#7FFFD4')}></span> },
						{ label: 'Azure', id: '#F0FFFF', before: <span style={beforeOptions('#F0FFFF')}></span> },
						{ label: 'Beige', id: '#F5F5DC', before: <span style={beforeOptions('#F5F5DC')}></span> },
					]}
					labelKey="label"
					valueKey="id"
					searchable={false}
					clearable={false}
					value={value}
					onChange={params => setValue(params.value)}
				/>
			</FormControl>
		</div>
	);
};
export const ItemAfterDependingOnLabelInfo = (args: IPropTypes) => {
	const [value, setValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);
	const afterOptions = (color: string) => {
		return {
			marginRight: '0.8rem',
			height: '1.6rem',
			width: '1.6rem',
			borderRadius: '0.4rem',
			display: 'inline-block',
			backgroundColor: color,
			border: '0.1rem solid #999',
		};
	};

	return (
		<div style={{ width: '40rem' }}>
			<FormControl
				caption="Optional help text"
				label={
					<>
						Dropdown example <span className="regular">(optional)</span>
					</>
				}
			>
				<Dropdown
					options={[
						{
							label: 'BAliceBlue',
							id: '#F0F8FF',
							after: (
								<>
									<span style={afterOptions('#F0F8FF')}></span> #00FFFF
								</>
							),
						},
						{
							label: 'AntiqueWhite',
							id: '#FAEBD7',
							after: (
								<>
									<span style={afterOptions('#FAEBD7')}></span> #00FFFF
								</>
							),
						},
						{
							label: 'Aqua',
							id: '#00FFFF',
							after: (
								<>
									<span style={afterOptions('#00FFFF')}></span> #00FFFF
								</>
							),
						},
						{
							label: 'Aquamarine',
							id: '#7FFFD4',
							after: (
								<>
									<span style={afterOptions('#7FFFD4')}></span> #7FFFD4
								</>
							),
						},
						{
							label: 'Azure',
							id: '#F0FFFF',
							after: (
								<>
									<span style={afterOptions('#F0FFFF')}></span> #F0FFFF
								</>
							),
						},
						{
							label: 'Beige',
							id: '#F5F5DC',
							after: (
								<>
									<span style={afterOptions('#F5F5DC')}></span> #F5F5DC
								</>
							),
						},
					]}
					labelKey="label"
					valueKey="id"
					searchable={false}
					clearable={false}
					value={value}
					onChange={params => setValue(params.value)}
				/>
			</FormControl>
		</div>
	);
};
export const CustomValueLabel = (args: IPropTypes) => {
	const [value, setValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);

	const customValueLabel = ({ option }: any) => {
		const styles = (color: string) => {
			return {
				marginRight: '0.8rem',
				height: '1.6rem',
				width: '1.6rem',
				borderRadius: '0.4rem',
				display: 'inline-block',
				backgroundColor: color,
				border: '0.1rem solid #999',
			};
		};
		return (
			<React.Fragment>
				<div style={{ display: 'flex', alignItems: 'center' }}>
					<span style={styles(option.id)}></span> <span style={{ flex: '1 1 auto' }}>{option.label}</span>
				</div>
			</React.Fragment>
		);
	};

	return (
		<div style={{ width: '40rem' }}>
			<FormControl
				caption="Optional help text"
				label={
					<>
						Dropdown example <span className="regular">(optional)</span>
					</>
				}
			>
				<Dropdown
					options={[
						{ label: 'AntiqueWhite', id: '#FAEBD7' },
						{ label: 'Aqua', id: '#00FFFF' },
						{ label: 'Aquamarine', id: '#7FFFD4' },
						{ label: 'Azure', id: '#F0FFFF' },
						{ label: 'Beige', id: '#F5F5DC' },
					]}
					labelKey="label"
					valueKey="id"
					searchable={false}
					clearable={false}
					getValueLabel={customValueLabel}
					value={value}
					onChange={params => setValue(params.value)}
				/>
			</FormControl>
		</div>
	);
};
export const Variants = (args: IPropTypes) => {
	return (
		<div style={{ width: '40rem' }}>
			<Dropdown
				options={[
					{ label: 'AntiqueWhite', id: '#FAEBD7' },
					{ label: 'Aqua', id: '#00FFFF' },
					{ label: 'Aquamarine', id: '#7FFFD4' },
					{ label: 'Azure', id: '#F0FFFF' },
					{ label: 'Beige', id: '#F5F5DC' },
				]}
				labelKey="id"
				valueKey="color"
				searchable={false}
				clearable={false}
				positive={true}
			/>
			<br />
			<Dropdown
				options={[
					{ label: 'AntiqueWhite', id: '#FAEBD7' },
					{ label: 'Aqua', id: '#00FFFF' },
					{ label: 'Aquamarine', id: '#7FFFD4' },
					{ label: 'Azure', id: '#F0FFFF' },
					{ label: 'Beige', id: '#F5F5DC' },
				]}
				labelKey="id"
				valueKey="color"
				searchable={false}
				clearable={false}
				error={true}
			/>
			<br />
			<Dropdown options={options} labelKey="id" valueKey="color" searchable={false} clearable={false} disabled />
			<br />
			<Dropdown
				options={[
					{ label: 'AntiqueWhite', id: '#FAEBD7' },
					{ label: 'Aqua', id: '#00FFFF' },
					{ label: 'Aquamarine', id: '#7FFFD4' },
					{ label: 'Azure', id: '#F0FFFF' },
					{ label: 'Beige', id: '#F5F5DC' },
				]}
				labelKey="id"
				valueKey="color"
				searchable={false}
				clearable={false}
				readOnly={true}
			/>
		</div>
	);
};
export const Sizes = (args: IPropTypes) => {
	return (
		<div style={{ width: '40rem' }}>
			<Dropdown
				size={'compact'}
				options={[
					{ label: 'AntiqueWhite', id: '#FAEBD7' },
					{ label: 'Aqua', id: '#00FFFF' },
					{ label: 'Aquamarine', id: '#7FFFD4' },
					{ label: 'Azure', id: '#F0FFFF' },
					{ label: 'Beige', id: '#F5F5DC' },
				]}
				labelKey="id"
				valueKey="color"
				searchable={false}
				clearable={false}
			/>
			<br />
			<Dropdown
				options={[
					{ label: 'AntiqueWhite', id: '#FAEBD7' },
					{ label: 'Aqua', id: '#00FFFF' },
					{ label: 'Aquamarine', id: '#7FFFD4' },
					{ label: 'Azure', id: '#F0FFFF' },
					{ label: 'Beige', id: '#F5F5DC' },
				]}
				labelKey="id"
				valueKey="color"
				searchable={false}
				clearable={false}
			/>
			<br />
			<Dropdown
				className=""
				size={'large'}
				options={[
					{ label: 'AntiqueWhite', id: '#FAEBD7' },
					{ label: 'Aqua', id: '#00FFFF' },
					{ label: 'Aquamarine', id: '#7FFFD4' },
					{ label: 'Azure', id: '#F0FFFF' },
					{ label: 'Beige', id: '#F5F5DC' },
				]}
				labelKey="id"
				valueKey="color"
				searchable={false}
				clearable={false}
			/>
		</div>
	);
};

export const DropdownInWebComponent = (args: IPropTypes) => {
	const [value, setValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);
	const [css, theme] = useStyletron();
	const ref = React.useRef();

	return (
		<div style={{ width: '40rem' }}>
			<DropdownWC
				className={css({ maxWidth: '40rem' })}
				id="epo-dropdown-97586"
				value={value}
				onChange={params => setValue(params.value)}
				options={options}
			></DropdownWC>
		</div>
	);
};

export const RefOverrides = () => {
	const [isOpen, setIsOpen] = useState(false);
	const myRef = React.createRef();
	const [dvalue, setDValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);
	const [value, setValue] = useState<any>('');

	const [css, theme] = useStyletron();

	const f = function(k: any, v: any) {
		return k && v && typeof v !== 'number' ? '' + v : v;
	};

	return (
		<div>
			<div
				style={{
					width: '60rem',
					padding: '1.6rem',
				}}
			>
				<DropdownWC
					ref={myRef}
					overrides={{
						ControlContainer: {
							style: {
								backgroundColor: 'var(--epods--color-bg-primary)',
								color: 'white',
							},
						},
					}}
					className={css({ maxWidth: '40rem' })}
					id="epo-dropdown-97586"
					value={dvalue}
					onChange={params => setDValue(params.value)}
					options={options}
				></DropdownWC>
			</div>
			<div className="m-xl p-l border rounded">
				<Button
					className="mb-l"
					onClick={() => {
						setIsOpen(true);
						setValue('Check console log \n -------------------------\n\n ' + JSON.stringify(myRef, f, 4));
						console.log('myRef :: ', myRef);
					}}
				>
					Press to get the REF
				</Button>
				<h4>Ref result</h4>
				<Textarea readOnly value={value} className={`mb-l ${css({ minHeight: '20rem' })}`}></Textarea>
				<h4>Override</h4>
				<Textarea
					readOnly
					className={css({ minHeight: '30rem' })}
					value={JSON.stringify(
						{
							ControlContainer: {
								style: {
									backgroundColor: 'var(--epods--color-bg-primary)',
									color: 'white',
								},
							},
						},
						null,
						4,
					)}
				></Textarea>
			</div>
		</div>
	);
};
