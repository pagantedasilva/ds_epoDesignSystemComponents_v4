import * as React from 'react';
import { FormControl } from '../../Form-control';
//import { Datepicker } from '../..';
import { Datepicker, IPropTypes } from './DatepickerDoc';
import nl from 'date-fns/locale/nl';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { Textarea } from '../../Textarea';
import { Button } from '../../Button';
import { Datepicker as _Datepicker } from '../';
import { useStyletron } from '../../../Themes';
import { Datepicker as BaseDatepicker } from '../base';

export default {
	title: 'Form/Datepicker',
	component: Datepicker,
	argTypes: {
		'aria-label': { table: { disable: true } },
		'aria-describedby': { table: { disable: true } },
		'aria-labelledby': { table: { disable: true } },
		displayValueAtRangeIndex: { table: { disable: true } },
		formatDisplayValue: { table: { disable: true } },
		disabled: { table: { category: 'Theme and layout' } },
		positive: { table: { category: 'Theme and layout' } },
		error: { table: { category: 'Theme and layout' } },
		size: { table: { category: 'Theme and layout' } },
		range: { table: { category: 'Theme and layout' } },
		clearable: { table: { category: 'Theme and layout' } },
		excludeDates: { table: { category: 'Control' } },
		filterDate: { table: { category: 'Control' } },
		formatString: { table: { category: 'Theme and layout' } },
		highlightDate: { table: { category: 'Theme and layout' } },
		includesDates: { table: { category: 'Control' } },
		locale: { table: { category: 'Theme and layout' } },
		mask: { table: { category: 'Theme and layout' } },
		maxDate: { table: { category: 'Control' } },
		minDate: { table: { category: 'Control' } },
		mountNode: { table: { category: 'Control' } },
		monthsShown: { table: { category: 'Theme and layout' } },
		onChange: { table: { category: 'Events' } },
		onDayClick: { table: { category: 'Events' } },
		onDayMouseLeave: { table: { category: 'Events' } },
		onDayMouseOver: { table: { category: 'Events' } },
		onMonthChange: { table: { category: 'Events' } },
		onYearChange: { table: { category: 'Events' } },
		onClose: { table: { category: 'Events' } },
		orientation: { table: { disable: true } },
		peekNextMonth: { table: { disable: true } },
		quickSelect: { table: { disable: true } },
		quickSelectOptions: { table: { disable: true } },
		timeSelectEnd: { table: { disable: true } },
		timeSelectStart: { table: { disable: true } },
		trapTabbing: { table: { disable: true } },
		value: { table: { category: 'Control' } },
		placeholder: { table: { category: 'Theme and layout' } },
		required: { table: { category: 'Theme and layout' } },
		...getStorybookBaseTableConfig,
		id: { table: { category: 'Input item properties' } },
		name: { table: { category: 'Input item properties' } },
		...getStorybookFormTableConfig,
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

	const ref = React.useRef();

	return (
		<div style={{ width: '40rem' }}>
			<FormControl
				label={
					<>
						Datepicker: <span className="regular">(optional)</span>
					</>
				}
				caption={() => 'caption'}
			>
				<Datepicker
					{...args}
					//autoFocusCalendar
					clearable
					trapTabbing
					//minDate={minDate}
					//maxDate={maxDate}
					value={value}
					//@ts-ignore
					onChange={({ date }) => {
						//@ts-ignore
						setValue(Array.isArray(date) ? date : [date]);
						console.log('changed');
					}}
					mountNode={ref.current}
				/>
			</FormControl>
			<span ref={ref}></span>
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
					//@ts-ignore
					value={value}
					//@ts-ignore
					onChange={({ date }) => setValue(Array.isArray(date) ? date : [date])}
				/>
			</FormControl>
		</div>
	);
};

const getNDaysFromNow = (n: number = 1): Date => {
	var nDaysFromNow = new Date(new Date().valueOf());
	nDaysFromNow.setDate(nDaysFromNow.getDate() + n);
	return nDaysFromNow;
};

export const WithExcludeDates = (args: IPropTypes) => {
	const [value, setValue] = React.useState([]);
	const excludeDates = [getNDaysFromNow(1), getNDaysFromNow(2), getNDaysFromNow(-1), getNDaysFromNow(-2)];
	return (
		<div data-epo="epo-datepicker">
			<FormControl label={'label'} caption={() => 'caption'}>
				<Datepicker
					{...args}
					excludeDates={excludeDates}
					value={value}
					// @ts-ignore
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

export const RefOverrides = () => {
	const myRef = React.createRef();
	const [value, setValue] = React.useState('');
	const [dvalue, setDValue] = React.useState([new Date()]);

	const myOnChange = ({ date }: any) => {
		setDValue(Array.isArray(date) ? date : [date]);
	};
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
				<_Datepicker
					ref={myRef}
					overrides={{
						Input: {
							props: {
								overrides: {
									Root: {
										style: {
											height: '6.4rem',
										},
									},
								},
							},
						},
					}}
					onChange={myOnChange}
					value={dvalue}
				/>
			</div>
			<div className="m-xl p-l border rounded">
				<Button
					className="mb-l"
					onClick={() => {
						setValue('Check console log \n -------------------------\n\n ' + JSON.stringify(myRef, f, 4));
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
								Input: {
									props: {
										overrides: {
											Root: {
												style: {
													height: '6.4rem',
												},
											},
										},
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

export const BaseComponent = (args: IPropTypes) => {
	const [value, setValue] = React.useState([new Date()]);

	return (
		<FormControl
			label={'Baseweb datepicker with DS styling on it (no custom logic)'}
			caption={() => 'Select a date'}
		>
			<BaseDatepicker
				{...args}
				value={value}
				onChange={({ date }) => setValue(Array.isArray(date) ? date : [date])}
				clearable
			/>
		</FormControl>
	);
};
