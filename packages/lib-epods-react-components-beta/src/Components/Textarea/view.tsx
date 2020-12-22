/* eslint-disable @typescript-eslint/no-unused-vars */
import React from 'react';
import { Textarea } from 'baseui/textarea';
import { IDummyProps, IOpenInterface } from './types';
import {
	TextareaBaseStyle,
	TextareaBaseFontStyle,
	TextareaEpoCustoms,
	TextareaDisabledInputStyles,
	TextareaInputResizable,
	TextareaSpacing,
} from './styles';

const View = (props: IDummyProps & IOpenInterface) => {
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

	const { clearable = false, required = false, error = false, positive = false, disabled = false, overrides, ...rest } = props;

	return (
		<Textarea
			clearable={clearable}
			required={required}
			error={error}
			positive={positive}
			{...rest}
			overrides={{
				Input: {
					props: {
						...dataProps,
						...dataAria,
						tabIndex: props.tabIndex || 0,
						readonly: props.readonly ? 'readonly' : false,
					},
					style: ({ $theme, $disabled }) => {
						return {
							// Colors and status
							...TextareaInputResizable(props),
							...TextareaBaseFontStyle($theme) as any,
							...TextareaDisabledInputStyles($theme, $disabled || disabled),
							// Spacing and sizes
							...TextareaSpacing($theme),
						};
					},
				},
				InputContainer: {
					props: {
						className: props.className || props.spacing,
						'data-epo': 'epo-textarea',
						key: props.key,
						ref: props.ref,
					},
					style: ({ $theme, $isFocused, $error, $positive }) => {
						return {
							// Colors and status
							...TextareaBaseFontStyle($theme),
							...TextareaBaseStyle($theme, props, $isFocused),
							...TextareaEpoCustoms($theme, $isFocused, $error, $positive, props),
						};
					},
				},
			}}
		/>
	);
};

export default View;
