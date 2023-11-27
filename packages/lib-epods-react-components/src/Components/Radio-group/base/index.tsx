import React from 'react';
import { withOverrides } from '../../../Utilities/hoc/withOverrides';
import { BaseComponentStyling } from './BaseComponentStyling';

import { RadioGroup as BWRadioGroup, RadioGroupProps as BaseUIRadioGroupProps } from 'baseui/radio';

const BaseComponentRadioGroup = (props: BaseUIRadioGroupProps) => <BWRadioGroup {...props} />;

export const RadioGroup = withOverrides<BaseUIRadioGroupProps>(BaseComponentRadioGroup, BaseComponentStyling as any);

export type RadioGroupProps = BaseUIRadioGroupProps;
