import React from 'react';
import { IPopover } from './types';
import View from './view';
import { withPermissions } from '../../hoc/withPermissions';

export const EpoPopover: React.FC<IPopover> = (props: any) => {
	const { ...rest } = props;

	return <View {...rest} />;
};

export const Popover = withPermissions(EpoPopover);
