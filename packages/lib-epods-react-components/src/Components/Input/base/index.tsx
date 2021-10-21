import React from 'react';
import { Input as BaseUIInput, InputProps as BaseUIInputProps } from 'baseui/input';
import { withOverrides } from '../../../Utilities/hoc/withOverrides';
import { BaseComponentStyling } from './BaseComponentStyling';

const BaseComponentInput = React.forwardRef((props: BaseUIInputProps, ref: any) => {
	return <BaseUIInput ref={ref} {...props} />;
});

export const Input = withOverrides<BaseUIInputProps>(BaseComponentInput, BaseComponentStyling as any);

export type InputProps = BaseUIInputProps;
