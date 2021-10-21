import React from 'react';
import { Textarea as BaseUITextarea, TextareaProps as BaseUITextareaProps } from 'baseui/textarea';
import { withOverrides } from '../../../Utilities/hoc/withOverrides';
import { BaseComponentStyling } from './BaseComponentStyling';

const BaseComponentDatepicker = React.forwardRef((props: BaseUITextareaProps, ref: any) => {
	return <BaseUITextarea ref={ref} {...props} />;
});

export const Textarea = withOverrides<BaseUITextareaProps>(BaseComponentDatepicker, BaseComponentStyling as any);

export type TextareaProps = BaseUITextareaProps;
