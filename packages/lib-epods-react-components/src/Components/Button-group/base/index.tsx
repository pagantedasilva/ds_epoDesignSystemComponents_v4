import React from 'react';
import { ButtonGroup as BaseUiButtonGroup } from 'baseui/button-group';
import { IDummyProps } from '../types';
import { withOverrides } from '../../../Utilities/hoc/withOverrides';
import { BaseComponentStyling } from './BaseComponentStyling';

const BaseComponentButtonGroup = React.forwardRef((props: IDummyProps, ref: any) => {
	const { children, ...rest } = props;

	return <BaseUiButtonGroup {...rest}>{children}</BaseUiButtonGroup>;
});

export const ButtonGroup = withOverrides(BaseComponentButtonGroup, BaseComponentStyling as any);
