import React from 'react';
import { withOverrides } from '../../../Utilities/hoc/withOverrides';
import { BaseComponentStyling } from './BaseComponentStyling';

import { Radio as BWRadio, RadioProps as BaseUIRadioProps } from 'baseui/radio';

const BaseComponentRadio = (props: BaseUIRadioProps) => <BWRadio {...props} />;

export const Radio = withOverrides<BaseUIRadioProps>(BaseComponentRadio, BaseComponentStyling as any);

export type RadioProps = BaseUIRadioProps;
