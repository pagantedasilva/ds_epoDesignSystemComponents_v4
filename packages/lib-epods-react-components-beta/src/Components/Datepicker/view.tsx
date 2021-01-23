/* eslint-disable @typescript-eslint/no-unused-vars */
import React from 'react';
import { Datepicker } from 'baseui/datepicker';
import { BaseProvider } from 'baseui';
import { Theme } from '../../Themes/epo/index';
import { Input } from '../Input';
import { withPermissionsProps } from '../../Utilities/hoc';
import { IDummyProps, IOpenInterface } from './types';
import { WeekdayHeaderStyles, DayStyles, DatepickerSpacingGlobal, DatepickerSpacingWeek, DatepickerMothSelectorOption, MonthYearSelectIconContainer } from './styles';
import './styles.scss';
import { Icon } from '../Icon';
import { StatefulTooltip } from '../Tooltip';
import { datepickerLiterals } from './i18n';

type EpoType = IDummyProps & withPermissionsProps;
const View = (props: EpoType & IOpenInterface) => {
	const [value, setValue] = React.useState(props.value);
	const { overrides, range, ...rest } = props;

	const dataProps: IOpenInterface = { ...props };
	const dataAria: IOpenInterface = { ...props };

	Object.keys(dataProps).map(function (key, _index) {
		if (!key.startsWith('data-')) {
			delete dataProps[key];
		}
	});
	Object.keys(dataAria).map(function (key, _index) {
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
							Root: {
								props: {
									...{
										className: props.className || props.spacing,
										'data-epo': 'epo-datepicker',
										key: props.HtmlKey,
										ref: props.HtmlRef,
										id: props.id,
									},
								},
							},
							InputWrapper: {
								style: () => ({backgroundColor: 'white'}),
							},
							Input: {
								component: Input,
								props: {
									...dataProps,
									...dataAria,
									name: props.name,
									iconAfter: 'today',
									placeholder: range
										? props.timeSelectStart
											? 'dd.mm.yyyy hh:mm - dd.mm.yyyy hh:mm'
											: 'dd.mm.yyyy - dd.mm.yyyy'
										: props.timeSelectStart
											? 'dd.mm.yyyy hh:mm'
											: 'dd.mm.yyyy',
									tabIndex: props.tabIndex || 0,
								},
							},
							CalendarHeader: {
								style: () => (DatepickerSpacingGlobal)
							},
							CalendarContainer: {
								style: () => (DatepickerSpacingGlobal)
							},
							MonthYearSelectIconContainer: { // TODO: improve with next Icon component approach
								component: () => (
									<MonthYearSelectIconContainer>
										<Icon icon="keyboard_arrow_down" color="#404955" size="22px" /> 
									</MonthYearSelectIconContainer>
								),
							},
							MonthYearSelectStatefulMenu: {
								props: {
									overrides: {
										List: {
											style: () => ({
												borderRadius: '4px',
											})
										},
										Option: {
											style: () => (DatepickerMothSelectorOption)
										}
									}
								}
							},
							NextButtonIcon: {
								component: () => (
									<StatefulTooltip  content={datepickerLiterals.nextMonth} position="top">	
										<div>
											<Icon icon="chevron_right" />
										</div>
									</StatefulTooltip>
								)
							},
							PrevButtonIcon: {
								component: () => (
									<StatefulTooltip  content={datepickerLiterals.prevMonth} position="top">
										<div>
											<Icon icon="chevron_left" />
										</div>
									</StatefulTooltip>
								)
							},
							WeekdayHeader: {
								style: () => (WeekdayHeaderStyles),
							},
							Week: {
								style: () => (DatepickerSpacingWeek),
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
