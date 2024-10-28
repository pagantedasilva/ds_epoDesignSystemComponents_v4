import React from 'react';
import { Checkbox as BaseUICheckbox, CheckboxProps as BaseUICheckboxProps } from 'baseui/checkbox';
import { withOverrides } from '../../../Utilities/hoc/withOverrides';
import { BaseComponentStyling } from './BaseComponentStyling';

const BaseComponentCheckbox = (props: BaseUICheckboxProps) => {
  return <BaseUICheckbox />;
};

export const Checkbox = withOverrides<BaseUICheckboxProps>(BaseComponentCheckbox, BaseComponentStyling as any);

export type CheckboxProps = BaseUICheckboxProps;
