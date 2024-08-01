import React from 'react';
import { withOverrides } from '../../../Utilities/hoc/withOverrides';
import { BaseComponentStyling } from './BaseComponentStyling';

import {
  StatefulTooltip as BWStatefulTooltip,
  StatefulTooltipProps as BaseUIStatefulTooltipProps,
} from 'baseui/tooltip';

const LocalStatefulTooltip = (props: BaseUIStatefulTooltipProps) => {
  const { showArrow = true } = props;

  return <BWStatefulTooltip {...props} showArrow={showArrow} />;
};

export const StatefulTooltip = withOverrides<BaseUIStatefulTooltipProps>(
  LocalStatefulTooltip,
  BaseComponentStyling as any
);

export type StatefulTooltipProps = BaseUIStatefulTooltipProps;
