import React from 'react';
import { Datepicker as BaseUIDatepicker } from 'baseui/datepicker';
import { withPermissionsProps } from '../../../Utilities/hoc';
import { IDummyProps } from '../types';
import { withOverrides } from "../../../Utilities/hoc/withOverrides";
import { BaseComponentStyling } from "./BaseComponentStyling";

type EpoType = IDummyProps & withPermissionsProps;
const BaseComponentDatepicker = React.forwardRef((props: EpoType, ref: any) => {
  return (
    <BaseUIDatepicker ref={ref} {...props} />
  );
});

export const Datepicker = withOverrides(BaseComponentDatepicker, BaseComponentStyling as any);