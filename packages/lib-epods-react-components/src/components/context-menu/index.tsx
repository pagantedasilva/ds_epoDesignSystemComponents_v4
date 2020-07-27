import React from 'react';
import { IContextMenu } from './types';
import View from './view';
import { withPermissions } from '../../hoc/withPermissions';

export const EpoContextMenu: React.FC<IContextMenu> = (props: any) => {
	const { ...rest } = props;
	return <View {...rest} />;
};

export const ContextMenu = withPermissions(EpoContextMenu);
