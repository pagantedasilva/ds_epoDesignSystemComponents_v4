import React from 'react';
import { IDummyProps } from '../types';
import { withOverrides } from "../../../Utilities/hoc/withOverrides";
import { BaseComponentStyling } from "./BaseComponentStyling";

import { StatefulTooltip as BWStatefulTooltip } from 'baseui/tooltip';

const LocalStatefulTooltip = (props: IDummyProps) => {
  const { showArrow = true } = props;

  return <BWStatefulTooltip {...props} showArrow={showArrow}/>
};

export const StatefulTooltip = withOverrides(LocalStatefulTooltip, BaseComponentStyling as any);