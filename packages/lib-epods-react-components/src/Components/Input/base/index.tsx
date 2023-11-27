import React from 'react';
import { Input as BaseUIInput, InputProps as BaseUIInputProps } from 'baseui/input';
import { withOverrides } from '../../../Utilities/hoc/withOverrides';
import { BaseComponentStyling } from './BaseComponentStyling';

const BaseComponentInput = (props: BaseUIInputProps) => <BaseUIInput {...props} />;

export const Input = withOverrides<BaseUIInputProps>(BaseComponentInput, BaseComponentStyling as any);

export type InputProps = BaseUIInputProps;
