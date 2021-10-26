import React from 'react';
import { Textarea as BaseUITextarea, TextareaProps as BaseUITextareaProps } from 'baseui/textarea';
import { withOverrides } from '../../../Utilities/hoc/withOverrides';
import { BaseComponentStyling } from './BaseComponentStyling';

const BaseComponentTextarea = (props: BaseUITextareaProps) => <BaseUITextarea {...props} />;

export const Textarea = withOverrides<BaseUITextareaProps>(BaseComponentTextarea, BaseComponentStyling as any);

export type TextareaProps = BaseUITextareaProps;
