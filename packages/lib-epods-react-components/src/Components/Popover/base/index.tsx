import React from 'react';
import { withOverrides } from "../../../Utilities/hoc/withOverrides";
import { BaseComponentStyling } from "./BaseComponentStyling";

import { StatefulPopover as BWStatefulPopover } from "baseui/popover";
import { IDummyProps as IDummyPropsStateful } from '../typesStateful';

import { BaseUIPopover } from './BaseUIPopover';
import { IDummyProps as IDummyPropsStateless } from '../typesStateless';

const BaseComponentStatelessPopover = React.forwardRef((props: IDummyPropsStateless, ref: any) => {
  return (
    <BaseUIPopover {...props} ref={ref} />
  );
});

export const StatelessPopover = withOverrides(BaseComponentStatelessPopover, BaseComponentStyling as any);

const BaseComponentStatefulPopover = (props: IDummyPropsStateful) => {
  return (
    <BWStatefulPopover {...props} />
  );
};

export const StatefulPopover = withOverrides(BaseComponentStatefulPopover, BaseComponentStyling as any);