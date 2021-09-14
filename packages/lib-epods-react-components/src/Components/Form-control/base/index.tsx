import React from 'react';
import { FormControl as BaseUiFormControl } from 'baseui/form-control';
import { IDummyProps } from '../types';
import { withOverrides } from '../../../Utilities/hoc/withOverrides';
import { BaseComponentStyling } from './BaseComponentStyling';

export const BaseComponentFormControl = React.forwardRef((props: IDummyProps, ref: any) => {
	const { children, ...rest } = props;

	return (
		<BaseUiFormControl {...rest} ref={ref}>
			{children}
		</BaseUiFormControl>
	);
});

export const FormControl = withOverrides(BaseComponentFormControl, BaseComponentStyling as any);
