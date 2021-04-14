import React from 'react';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
import { ISmartProps } from './types';
import { View } from './view';

export type CardProps = ISmartProps & withPermissionsProps;

export { StyledAction } from 'baseui/card';
export { StyledBody } from 'baseui/card';
export { StyledContents } from 'baseui/card';
export { StyledHeaderImage } from 'baseui/card';
export { StyledThumbnail } from 'baseui/card';
export { StyledTitle } from 'baseui/card';
export { StyledRoot } from 'baseui/card';
export { StyledWrapper } from 'baseui/card';

export const Card = (props: CardProps) => {
	return <View {...props} />;
};
