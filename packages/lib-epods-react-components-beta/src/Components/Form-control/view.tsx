import React from 'react';
import { FormControl } from 'baseui/form-control';
import { ThemeProvider } from 'baseui';
import { Theme } from '../../Themes/epo/themeProvider/ThemeProvider';
import { IDummyProps } from './types';
import { LabelRequiredDot, LabelRequiredDotError } from './styles';
import { overrides } from './overrides';

export const View = (props: IDummyProps) => {
	const { children, label, ...rest } = props;
	let finalLabel = label;

	if (props.required) {
		if (props.error) {
			finalLabel = (
				<>
					{label}
					<LabelRequiredDotError>•</LabelRequiredDotError>
				</>
			);
		} else {
			finalLabel = (
				<>
					{label}
					<LabelRequiredDot>•</LabelRequiredDot>
				</>
			);
		}
	}
	return (
		<ThemeProvider theme={Theme}>
			<div className={props.spacing}>
				<FormControl
					{...rest}
					label={finalLabel || <>&nbsp;</>}
					overrides={overrides}
				>
					{children}
				</FormControl>
			</div>
		</ThemeProvider>
	);
};
