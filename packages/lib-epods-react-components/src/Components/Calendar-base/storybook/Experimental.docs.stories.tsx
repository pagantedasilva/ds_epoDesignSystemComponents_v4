import React from 'react';
import { Calendar, CalendarProps } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs';
import { useStyletron } from '../../../Themes';
import { Button } from '../../Button';
import { Contributions } from '../../../Icons/Contributions';
import { OpenInNew } from '../../../Icons/OpenInNew';
import { borderRadius } from '../../../Utilities/utils/Theming';

export default {
	title: 'Experimental/Calendar Demo',
	component: Calendar,
	parameters: {
		docs: {
			page: () => (
				<div className="docstable">
					<style>{playgroundStyles}</style>
					<Primary />
					<ArgsTable story={PRIMARY_STORY} />
				</div>
			),
		},
	},
};

export const CalendarDemo = ({ ...args }: CalendarProps) => {
	const [value, setValue] = React.useState<Date[]>();
	const [css] = useStyletron();

	const _teleworkData = {
		'2022-07-17': {
			vacation: true,
		},
		'2022-07-16': {
			vacation: true,
		},
		'2022-07-15': {
			vacation: true,
		},
		'2022-07-22': {
			option: 'Telework',
		},
		'2022-07-23': {
			option: 'Telework',
			vacation: true,
		},
		'2022-07-25': {
			option: 'Telework',
		},
		'2022-08-04': {
			option: 'Telework',
		},
		'2022-08-02': {
			option: 'Telework',
		},
	};

	const buildYear = (_date: Date) => {
		const _year = _date.getFullYear();
		const _month = ('0' + (+_date.getMonth() + 1)).slice(-2);
		const _day = ('0' + _date.getDate()).slice(-2);
		return _year + '-' + _month + '-' + _day;
	};

	const DayLayout = (propsDayLayout) => {
		return (
			<>
				{_teleworkData[buildYear(propsDayLayout.$date)]?.option && (
					<div>
						<Button
							theme="primary"
							size="mini"
							className={
								'mb-xs rounded-sm ' +
								css({
									backgroundColor: 'var(--epods--color-signal-error-border) !important',
								})
							}
							onClick={() => {
								console.log('propsDay :: ', propsDayLayout.$date);
							}}
							isSelected={isToday(propsDayLayout.$date)}
						>
							<Contributions size="medium" />
						</Button>
					</div>
				)}
				{_teleworkData[buildYear(propsDayLayout.$date)]?.vacation && (
					<div>
						<Button
							theme="primary"
							size="mini"
							className={
								'mb-s rounded-sm ' +
								css({
									backgroundColor: 'var(--epods--color-signal-info-border) !important',
								})
							}
							onClick={() => {
								console.log('propsDay :: ', propsDayLayout.$date);
							}}
							isSelected={isToday(propsDayLayout.$date)}
						>
							<OpenInNew size="medium" />
						</Button>
					</div>
				)}
			</>
		);
	};

	const isToday = (someDate) => {
		const today = new Date();
		return (
			someDate.getDate() == today.getDate() &&
			someDate.getMonth() == today.getMonth() &&
			someDate.getFullYear() == today.getFullYear()
		);
	};

	return (
		<div className="p-m my-0">
			<Calendar
				monthsShown={2}
				dateLabel={(propsDay: Date) => {
					return <DayLayout $date={propsDay} />;
				}}
				{...args}
				overrides={{
					CalendarHeader: {
						style: () => ({
							width: '100%',
						}),
					},
					WeekdayHeader: {
						style: () => ({
							width: '60px',
						}),
					},
					Day: {
						style: {
							width: '60px',
							height: '90px',
							':after': {
								...borderRadius('10px'),
							},
						},
					},
				}}
				trapTabbing
				value={value}
				onDayClick={({ date }) => {
					console.log(date);
				}}
				onChange={({ date }: { date }) => {
					setValue(Array.isArray(date) ? date : [date]);
					console.log('changed');
				}}
			/>
		</div>
	);
};
