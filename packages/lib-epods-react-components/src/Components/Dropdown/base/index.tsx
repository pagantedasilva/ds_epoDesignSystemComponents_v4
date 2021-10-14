import React from 'react';
import { BaseUISelect } from './BaseUISelect';
import { withOverrides } from '../../../Utilities/hoc/withOverrides';
import { BaseComponentStyling } from './BaseComponentStyling';

import { SelectProps as BaseUISelectProps } from 'baseui/select';

const LocaleDropdown = React.forwardRef((props: BaseUISelectProps, ref: any) => {
	return <BaseUISelect {...props} ref={ref} />;
});

export const Dropdown = withOverrides<BaseUISelectProps>(LocaleDropdown, BaseComponentStyling as any);

export type SelectProps = BaseUISelectProps;
