/* eslint-disable @typescript-eslint/no-unused-vars */
import React from 'react';
import { Datepicker, StatefulDatepicker  } from 'baseui/datepicker';
import { ThemeProvider, BaseProvider } from 'baseui';
import { Theme } from '../../themes/epo/index';
import { EpoInput } from '../input';
import matching from './datepickerCore';
import { withPermissionsProps } from '../../hoc';
import { IDummyProps } from './types';
import { CalendarHeaderStyles, MonthHeaderStyles, MonthYearSelectButtonStyles, NextButtonStyles, PrevButtonStyles, WeekdayHeaderStyles, DayStyles } from './styles';

type EpoType = IDummyProps & withPermissionsProps;
const View = (props: EpoType) => {
	//const [value, setValue] = React.useState(props.value);
	const [value, setValue] = React.useState([new Date()]);
	const { overrides, ...rest } = props;

	const newProps = matching(rest);
	
	const DatepickerComponent = () => {
		return (
			<BaseProvider theme={Theme}>
					<Datepicker
						{...props}
						//disabled={props.disabled || props.allowed === false}
						formatString="dd.MM.yyyy"
						mask="99.99.9999"
						value={value}
						onChange={({ date }) => setValue(Array.isArray(date) ? date : [date])}
						overrides={{
							Input: {
								component: EpoInput,
								props: { placeholder: 'dd.mm.yyyy' },
							},
							CalendarHeader: {
								style: () => {
									return CalendarHeaderStyles;
								},
							},
							MonthHeader: {
								style: () => {
									return MonthHeaderStyles
								},
							},
							MonthYearSelectButton: {
								style: () => {
									return MonthYearSelectButtonStyles
								},
							},
							NextButton: {
								style: () => {
									return NextButtonStyles
								},
							},
							PrevButton: {
								style: () => {
									return PrevButtonStyles
								},
							},
							WeekdayHeader: {
								style: () => {
									return WeekdayHeaderStyles
								},
							},
							Day: {
								style: ({ $isHighlighted, $selected, $isHovered }) => {
									return DayStyles($isHighlighted, $selected, $isHovered)
								},
							},
						}}
					/>
			</BaseProvider>
		);
	};
	return props.displayMode === 1 && props.allowed === false ? null : <DatepickerComponent />;
};

export default View;
