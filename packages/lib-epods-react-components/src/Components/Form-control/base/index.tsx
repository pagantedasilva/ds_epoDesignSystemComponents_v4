import React from 'react';
import { FormControl as BaseUiFormControl } from 'baseui/form-control';
import { IDummyProps } from '../types';
import { LabelRequiredDot, LabelRequiredDotError } from '../styles';
import { getHTMLAttributes } from '../../../Utilities/utils/Funtions/data-aria-attrs';
import { withOverrides } from '../../../Utilities/hoc/withOverrides';
import { BaseComponentStyling } from './BaseComponentStyling';

export const BaseComponentFormControl = React.forwardRef((props: IDummyProps, ref: any) => {
	const { children, label, ...rest } = props;
	const HTMLAttrs = getHTMLAttributes(props);
	let finalLabel = label;

	if (props.required) {
		finalLabel = props.error ? (
			<>
				{label}
				<LabelRequiredDotError>•</LabelRequiredDotError>
			</>
		) : (
			<>
				{label}
				<LabelRequiredDot>•</LabelRequiredDot>
			</>
		);
	}

	return (
		<BaseUiFormControl
			{...HTMLAttrs.dataProps}
			{...HTMLAttrs.ariaProps}
			{...rest}
			ref={ref}
			label={finalLabel || <>&nbsp;</>}
		>
			{children}
		</BaseUiFormControl>
	);
});

export const FormControl = withOverrides(BaseComponentFormControl, BaseComponentStyling as any);
