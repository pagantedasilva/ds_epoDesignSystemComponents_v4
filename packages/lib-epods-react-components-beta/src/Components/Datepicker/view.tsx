/* eslint-disable @typescript-eslint/no-unused-vars */
import React from 'react';
import { Datepicker } from 'baseui/datepicker';
import { BaseProvider } from 'baseui';
import { Theme } from '../../Themes/epo/index';
import { withPermissionsProps } from '../../Utilities/hoc';
import { IDummyProps, IOpenInterface } from './types';
import './styles.scss';
import { overrides as customOverrides } from './overrides';

type EpoType = IDummyProps & withPermissionsProps;
export const View = (props: EpoType & IOpenInterface) => {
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
						overrides={customOverrides(props, dataProps, dataAria, range)}
					/>
				</div>
			</BaseProvider>
		);
	};
	return props.displayMode === 1 && props.allowed === false ? null : <DatepickerComponent />;
};
