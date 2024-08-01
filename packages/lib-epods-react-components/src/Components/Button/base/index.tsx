import React from 'react';
import { Button as BaseUIButton, ButtonProps as BaseUIButtonProps } from 'baseui/button';
import { withOverrides } from '../../../Utilities/hoc/withOverrides';
import { BaseComponentStyling } from './BaseComponentStyling';

const BaseComponentButton = (props: BaseUIButtonProps) => {
  const { children, ...rest } = props;

  return <BaseUIButton {...rest}>{children}</BaseUIButton>;
};

export const Button = withOverrides<BaseUIButtonProps>(BaseComponentButton, BaseComponentStyling as any);

export type ButtonProps = BaseUIButtonProps;
