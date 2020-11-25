/* eslint-disable @typescript-eslint/no-unused-vars */
import React from 'react';
import { Datepicker } from 'baseui/datepicker';
import { BaseProvider } from 'baseui';
import { Theme } from '../../themes/epo/index';
import { EpoInput } from '../input';
import matching from './datepickerCore';
import { withPermissionsProps } from '../../hoc';
import { IDummyProps, IOpenInterface } from './types';
import {
	CalendarHeaderStyles,
	MonthHeaderStyles,
	MonthYearSelectButtonStyles,
	NextButtonStyles,
	PrevButtonStyles,
	WeekdayHeaderStyles,
	DayStyles,
} from './styles';
import './styles.scss';

type EpoType = IDummyProps & withPermissionsProps;
const View = (props: EpoType & IOpenInterface) => {
	const [value, setValue] = React.useState(props.value);
	const { overrides, range, ...rest } = props;

	const newProps = matching(rest);

	const dataProps: IOpenInterface = { ...props };
	const dataAria: IOpenInterface = { ...props };
	Object.keys(dataProps).map(function(key, _index) {
		if (!key.startsWith('data-')) {
			delete dataProps[key];
		}
	});
	Object.keys(dataAria).map(function(key, _index) {
		if (!key.startsWith('aria-')) {
			delete dataAria[key];
		}
	});

	const DatepickerComponent = () => {
		props.onChange && props.onChange({ date: value });
		return (
			<BaseProvider theme={Theme}>
				<div className={props.spacing}>
					<Datepicker
						{...props}
						formatString={props.timeSelectStart ? 'dd.MM.yyyy hh:mm' : 'dd.MM.yyyy'}
						mask={
							range
								? props.timeSelectStart
									? '99.99.9999 99:99 - 99.99.9999 99:99'
									: '99.99.9999 - 99.99.9999'
								: props.timeSelectStart
								? '99.99.9999 99:99'
								: '99.99.9999'
						}
						range={range}
						value={value}
						onChange={props.onChange || (({ date }) => setValue(Array.isArray(date) ? date : [date]))}
						overrides={{
							Input: {
								component: EpoInput,
								props: {
									...dataProps,
									...dataAria,
									iconAfter: 'today',
									placeholder: range
										? props.timeSelectStart
											? 'dd.mm.yyyy hh:mm - dd.mm.yyyy hh:mm'
											: 'dd.mm.yyyy - dd.mm.yyyy'
										: props.timeSelectStart
										? 'dd.mm.yyyy hh:mm'
										: 'dd.mm.yyyy',
									tabindex: props.tabindex || 0,
								},
							},
							CalendarHeader: {
								style: () => {
									return CalendarHeaderStyles;
								},
							},
							MonthHeader: {
								style: () => {
									return MonthHeaderStyles;
								},
							},
							MonthYearSelectButton: {
								style: () => {
									return MonthYearSelectButtonStyles;
								},
							},
							NextButton: {
								style: () => {
									return NextButtonStyles;
								},
							},
							PrevButton: {
								style: () => {
									return PrevButtonStyles;
								},
							},
							WeekdayHeader: {
								style: () => {
									return WeekdayHeaderStyles;
								},
							},
							Day: {
								style: ({ $isHighlighted, $selected, $isHovered }) => {
									return DayStyles($isHighlighted, $selected, $isHovered);
								},
							},
						}}
					/>
				</div>
			</BaseProvider>
		);
	};
	return props.displayMode === 1 && props.allowed === false ? null : <DatepickerComponent />;
};

export default View;
