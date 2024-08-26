import React from 'react';
import { FormControl as BaseUIFormControl, FormControlProps as BaseUIFormControlProps } from 'baseui/form-control';
import { withOverrides } from '../../../Utilities/hoc/withOverrides';
import { BaseComponentStyling } from './BaseComponentStyling';

export const BaseComponentFormControl = (props: BaseUIFormControlProps) => {
  const { children, ...rest } = props;

  return <BaseUIFormControl {...rest}>{children}</BaseUIFormControl>;
};

export const FormControl = withOverrides<BaseUIFormControlProps>(BaseComponentFormControl, BaseComponentStyling as any);

export type FormControlProps = BaseUIFormControlProps;
