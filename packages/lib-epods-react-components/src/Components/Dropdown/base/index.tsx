import React from 'react';
import { IDummyProps } from '../types';
import { localeDropdown } from '../i18n';
import { LocaleProvider } from '../../../Themes';
import { BaseUISelect } from './BaseUISelect';
import { withOverrides } from "../../../Utilities/hoc/withOverrides";
import { BaseComponentStyling } from "./BaseComponentStyling";

const LocaleDropdown = React.forwardRef((props: IDummyProps, ref: any) => {
  return (
    <LocaleProvider locale={localeDropdown(props)}>
      <BaseUISelect {...props} ref={ref} />
    </LocaleProvider>
  );
});

export const Dropdown = withOverrides(LocaleDropdown, BaseComponentStyling as any);