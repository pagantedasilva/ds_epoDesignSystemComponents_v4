import React from 'react';
import { Button as BaseUiButton, ButtonProps as BaseUiButtonProps } from 'baseui/button';
import { withOverrides } from '../../../Utilities/hoc/withOverrides';
import { BaseComponentStyling } from './BaseComponentStyling';

const BaseComponentButton = (props: BaseUiButtonProps) => {
	const { children, ...rest } = props;

	return <BaseUiButton {...rest}>{children}</BaseUiButton>;
};

export const Button = withOverrides<BaseUiButtonProps>(BaseComponentButton, BaseComponentStyling as any);

export type ButtonProps = BaseUiButtonProps;
