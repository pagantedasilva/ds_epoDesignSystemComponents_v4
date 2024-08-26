import React from 'react';
import { ButtonGroup as BaseUiButtonGroup, ButtonGroupProps as BaseUIButtonGroupProps } from 'baseui/button-group';
import { withOverrides } from '../../../Utilities/hoc/withOverrides';
import { BaseComponentStyling } from './BaseComponentStyling';

const BaseComponentButtonGroup = (props: BaseUIButtonGroupProps) => {
  const { children, ...rest } = props;

  return <BaseUiButtonGroup {...rest}>{children}</BaseUiButtonGroup>;
};

export const ButtonGroup = withOverrides<BaseUIButtonGroupProps>(BaseComponentButtonGroup, BaseComponentStyling as any);

export type ButtonGroupProps = BaseUIButtonGroupProps;
