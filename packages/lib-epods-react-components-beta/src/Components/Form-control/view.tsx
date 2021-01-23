import React from 'react';
import { FormControl } from 'baseui/form-control';
import { ThemeProvider } from 'baseui';
import { Theme } from '../../Themes/epo/themeProvider/ThemeProvider';
import { IDummyProps } from './types';
import { CaptionBase, LabelBase, LabelRequiredDot, LabelRequiredDotError } from './styles';

const View = (props: IDummyProps) => {
	const { children, overrides, label, ...rest } = props;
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
					overrides={{
						Label: {
							style: ({ $theme, $disabled, $error, $positive }) => {
								return {
									...LabelBase($theme, $disabled, $error, $positive),
								};
							},
						},
						Caption: {
							style: ({ $theme, $disabled, $error, $positive }) => {
								return {
									...CaptionBase($theme, $disabled, $error, $positive),
								};
							},
						},
					}}
				>
					{children}
				</FormControl>
			</div>
		</ThemeProvider>
	);
};

export default View;
