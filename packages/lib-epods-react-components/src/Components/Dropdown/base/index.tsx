import React from 'react';
import { BaseUISelect } from './BaseUISelect';
import { withOverrides } from '../../../Utilities/hoc/withOverrides';
import { BaseComponentStyling } from './BaseComponentStyling';

import { SelectProps as BaseUIDropdownProps } from 'baseui/select';

const LocaleDropdown = (props: BaseUIDropdownProps) => <BaseUISelect {...props} />;

export const Dropdown = withOverrides<BaseUIDropdownProps>(LocaleDropdown, BaseComponentStyling as any);

export type DropdownProps = BaseUIDropdownProps;
