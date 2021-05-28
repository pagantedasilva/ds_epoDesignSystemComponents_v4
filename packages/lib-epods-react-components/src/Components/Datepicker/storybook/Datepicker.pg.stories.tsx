import React from 'react';
import { FormControl } from '../../Form-control';
import { Datepicker } from '../..';
import { DocDatepicker as _Datepicker, IPropTypes } from './DatepickerDoc';
import nl from 'date-fns/locale/nl';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';

import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
export default {
	title: 'Drupal/Forms/Datepicker',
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
		range: { table: { category: 'Theme and layout' }, control: { type: 'boolean' } },
		clearable: { table: { category: 'Theme and layout' } },
		excludeDates: { table: { disable: true } },
		filterDate: { table: { disable: true } },
		formatString: { table: { disable: true } },
		highlightDate: { table: { disable: true } },
		includesDates: { table: { disable: true } },
		locale: { table: { disable: true } },
		mask: { table: { disable: true } },
		maxDate: { table: { disable: true } },
		minDate: { table: { disable: true } },
		mountNode: { table: { disable: true } },
		monthsShown: { table: { category: 'Theme and layout' }, control: { type: 'number' } },
		onChange: { table: { disable: true } },
		onDayClick: { table: { disable: true } },
		onDayMouseLeave: { table: { disable: true } },
		onDayMouseOver: { table: { disable: true } },
		onMonthChange: { table: { disable: true } },
		onYearChange: { table: { disable: true } },
		onClose: { table: { disable: true } },
		orientation: { table: { disable: true } },
		peekNextMonth: { table: { disable: true } },
		quickSelect: { table: { disable: true } },
		quickSelectOptions: { table: { disable: true } },
		timeSelectEnd: { table: { disable: true } },
		timeSelectStart: { table: { disable: true } },
		trapTabbing: { table: { disable: true } },
		value: { table: { disable: true } },
		placeholder: { table: { disable: true } },
		required: { table: { disable: true } },
		// -----------------------------------
		id: { table: { disable: true } },
		ref: { table: { disable: true } },
		className: { table: { disable: true } },
		'root-ref': { table: { disable: true } },
		'root-role': { table: { disable: true } },
		'root-tabindex': { table: { disable: true } },
		'root-props': { table: { disable: true } },
		name: { table: { disable: true } },
		tabIndex: { table: { disable: true } },
		'input-props': { table: { disable: true } },
	},
	parameters: {
		docs: {
			page: () => (
				<div className="docstable">
					<style>
						{
							' .sbdocs.sbdocs-content {max-width: none;width: 99%;} .sbdocs.sbdocs-wrapper{padding: 0}  .docstable table  tr th:not(:first-child):not(:last-child), .docstable table tr td:not(:first-child):not(:last-child) { display: none }'
						}
					</style>
					{/* <Title />
			<Subtitle />
			<Description /> */}
					<Primary />
					<ArgsTable story={PRIMARY_STORY} />
					{/* <Stories /> */}
				</div>
			),
		},
	},
};

export const PlaygroundLite = (args: IPropTypes) => {
	const [value, setValue] = React.useState([]);
	const minDate = new Date(new Date().getFullYear(), new Date().getMonth(), 3);
	const maxDate = new Date(new Date().getFullYear(), new Date().getMonth(), 28);
	return (
		<div
			className="p-xs my-0"
			style={{
				width: '400px',
				height: '450px',
			}}
		>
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
					trapTabbing
					//minDate={minDate}
					maxDate={maxDate}
					value={value}
					//@ts-ignore
					onChange={({ date }) => {
						//@ts-ignore
						setValue(Array.isArray(date) ? date : [date]);
						console.log('changed');
					}}
				/>
			</FormControl>
		</div>
	);
};
