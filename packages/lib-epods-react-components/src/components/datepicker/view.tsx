/* eslint-disable @typescript-eslint/no-unused-vars */
import React from 'react';
import { Datepicker as DatepickerBW } from 'baseui/datepicker';
import { ThemeProvider } from 'baseui';
import { Provider as StyletronProvider } from 'styletron-react';
import { Theme } from '../../themes/epo/index';
import { Input } from '../input';
import matching from './datepickerCore';
import { withPermissionsProps } from '../../hoc';
import { IDummyProps } from './types';

type EpoType = IDummyProps & withPermissionsProps;
const View = (props: EpoType) => {
	const [value, setValue] = React.useState(props.value);
	const { overrides, ...rest } = props;

	const newProps = matching(rest);

	const inputBaseStyle = {
		backgroundColor: 'var(--epods--color-white)',
		borderWidth: '1px',
		borderStyle: 'solid',
		borderColor: '#cbd0d6',
		fontSize: 'var(--epods--font-size-p)',
		color: 'var(--epods--color-progress-steps)',
	};
	let inputStatusStyle = {};
	if (props.error) {
		inputStatusStyle = {
			backgroundColor: 'var(--epods--color-signal-error-background)',
			boxShadow: '0 0 0px 1px var(--epods--color-signal-error) inset',
			border: '1px solid var(--epods--color-signal-error)',
			fontSize: 'var(--epods--font-size-p)',
		};
	}
	const DatepickerComponent = () => {
		// const { required, label } = props;
		return (
			<ThemeProvider theme={Theme}>
				<div style={{ display: 'inline-block' }}>
					{props.label && (
						<label
							style={{
								fontFamily: 'var(--epods--font-secondary)',
								color: 'var(--epods--color-brand-grey)',
								fontWeight: '400',
								fontSize: 'var(--epods--font-size-p)',
							}}
						>
							{props.label}
							{props.required && (
								<span
									style={{
										width: '1em',
										textAlign: 'center',
										color: props.error
											? 'var(--epods--color-signal-error-text)'
											: 'var(--epods--color-primary)',
										display: 'inline-block',
									}}
								>
									•
								</span>
							)}
						</label>
					)}
					<DatepickerBW
						{...newProps}
						disabled={props.disabled || props.allowed === false}
						formatString="dd.MM.yyyy"
						value={value}
						onChange={({ date }) => {
							setValue(Array.isArray(date) ? date : [date]);
							props.onChange([date]);
						}}
						overrides={{
							Input: {
								component: Input,
								props: { placeholder: 'dd.mm.yyyy' },
							},
							CalendarHeader: {
								style: () => {
									return {
										backgroundColor: 'var(--epods--color-background-pill)',
										color: 'var(--epods--color-progress-steps)',
										fontSize: 'var(--epods--font-size-p)',
									};
								},
							},
							MonthHeader: {
								style: () => {
									return {
										backgroundColor: 'var(--epods--color-background-pill)',
										color: 'var(--epods--color-progress-steps)',
										fontSize: 'var(--epods--font-size-p)',
									};
								},
							},
							MonthYearSelectButton: {
								style: () => {
									return {
										color: 'var(--epods--color-progress-steps)',
										fontSize: 'var(--epods--font-size-p)',
										':hover': {
											background: 'rgba(0,0,0,0.05)',
										},
										':active': {
											background: 'transparent',
										},
										':selected': {
											background: 'transparent',
										},
										':focus': {
											background: 'rgba(0,0,0,0.05)',
										},
									};
								},
							},
							NextButton: {
								style: () => {
									return {
										color: 'var(--epods--color-progress-steps)',
										fontSize: 'var(--epods--font-size-p)',
										':hover': {
											background: 'rgba(0,0,0,0.05)',
										},
										':active': {
											background: 'transparent',
										},
										':selected': {
											background: 'transparent',
										},
										':focus': {
											background: 'rgba(0,0,0,0.05)',
										},
									};
								},
							},
							PrevButton: {
								style: () => {
									return {
										color: 'var(--epods--color-progress-steps)',
										fontSize: 'var(--epods--font-size-p)',
										':hover': {
											background: 'rgba(0,0,0,0.05)',
										},
										':active': {
											background: 'transparent',
										},
										':selected': {
											background: 'transparent',
										},
										':focus': {
											background: 'rgba(0,0,0,0.05)',
										},
									};
								},
							},
							WeekdayHeader: {
								style: () => {
									return {
										color: 'var(--epods--color-progress-steps)',
										fontSize: 'var(--epods--font-size-p)',
									};
								},
							},
							Day: {
								style: ({ $isHighlighted }) => {
									return {
										':after': {
											backgroundColor: $isHighlighted
												? 'var(--epods--color-btn-secondary-disabled)'
												: 'transparent',
											borderColor: $isHighlighted
												? 'var(--epods--color-btn-secondary-active)'
												: 'transparent',
											borderTopRightRadius: '4px',
											borderBottomRightRadius: '4px',
											borderTopLeftRadius: '4px',
											borderBottomLeftRadius: '4px',
											fontSize: 'var(--epods--font-size-p)',
										},
									};
								},
							},
						}}
					/>
				</div>
			</ThemeProvider>
		);
	};
	return (
		<>
			{props.engine ? (
				props.displayMode === 1 && props.allowed === false ? null : (
					<StyletronProvider value={props.engine}>
						<DatepickerComponent />
					</StyletronProvider>
				)
			) : props.displayMode === 1 && props.allowed === false ? null : (
				<DatepickerComponent />
			)}
		</>
	);
};

export default View;
