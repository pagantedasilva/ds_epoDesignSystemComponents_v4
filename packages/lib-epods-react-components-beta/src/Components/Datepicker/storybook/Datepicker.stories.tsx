import React from 'react';
import { FormControl } from '../../Form-control';
import { Datepicker } from '../..';
import { DocDatepicker as _Datepicker, IPropTypes } from './DatepickerDoc';
import nl from 'date-fns/locale/nl';

export default {
	title: 'Form/Datepicker',
	component: Datepicker,
	argTypes: {
		peekNextMonth: { table: { disable: true } },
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
	const [value, setValue] = React.useState([]);
	const minDate = new Date(new Date().getFullYear(), new Date().getMonth(), 3);
	const maxDate = new Date(new Date().getFullYear(), new Date().getMonth(), 28);
	return (
		<div style={{ width: '400px' }}>
			<FormControl
				label={
					<>
						Datepicker: <span className="regular">(optional)</span>
					</>
				}
				caption={() => 'caption'}
			>
				<Datepicker
					id="dtp-001"
					{...args}
					//autoFocusCalendar
					clearable
					trapTabbing
					//minDate={minDate}
					//maxDate={maxDate}
					value={value}
					onChange={({ date }) => setValue(Array.isArray(date) ? date : [date])}
				/>
			</FormControl>
		</div>
	);
};

export const Disabled = (args: IPropTypes) => {
	const [value, setValue] = React.useState([new Date()]);
	return (
		<FormControl disabled label={'label'} caption={() => 'caption'}>
			<Datepicker
				{...args}
				value={value}
				onChange={({ date }) => setValue(Array.isArray(date) ? date : [date])}
			/>
		</FormControl>
	);
};

export const Error = (args: IPropTypes) => {
	const [value, setValue] = React.useState([new Date()]);
	return (
		<FormControl error label={'label'} caption={() => 'caption'}>
			<Datepicker
				{...args}
				value={value}
				onChange={({ date }) => setValue(Array.isArray(date) ? date : [date])}
			/>
		</FormControl>
	);
};

export const Positive = (args: IPropTypes) => {
	const [value, setValue] = React.useState([new Date()]);
	return (
		<FormControl positive label={'label'} caption={() => 'caption'}>
			<Datepicker
				{...args}
				value={value}
				onChange={({ date }) => setValue(Array.isArray(date) ? date : [date])}
			/>
		</FormControl>
	);
};

export const Clearable = (args: IPropTypes) => {
	const [value, setValue] = React.useState([new Date()]);
	return (
		<FormControl label={'label'} caption={() => 'caption'}>
			<Datepicker
				{...args}
				value={value}
				clearable
				onChange={({ date }) => setValue(Array.isArray(date) ? date : [date])}
			/>
		</FormControl>
	);
};

export const MinMaxDates = (args: IPropTypes) => {
	const [value, setValue] = React.useState([]);
	const minDate = new Date(new Date().getFullYear(), new Date().getMonth(), 3);
	const maxDate = new Date(new Date().getFullYear(), new Date().getMonth(), 28);
	return (
		<div data-epo="epo-datepicker">
			<FormControl label={'label'} caption={() => 'caption'}>
				<Datepicker
					{...args}
					minDate={minDate}
					maxDate={maxDate}
					value={value}
					onChange={({ date }) => setValue(Array.isArray(date) ? date : [date])}
				/>
			</FormControl>
		</div>
	);
};

export const Range = (args: IPropTypes) => {
	const [value, setValue] = React.useState([new Date()]);

	const myOnChange = ({ date }: any) => {
		setValue(Array.isArray(date) ? date : [date]);
	};
	return (
		<FormControl label={'label'} caption={() => 'caption'}>
			<Datepicker range monthsShown={2} onChange={myOnChange} value={value} />
		</FormControl>
	);
};
