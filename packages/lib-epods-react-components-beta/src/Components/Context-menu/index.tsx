import React from 'react';
import { withPermissions } from '../../Utilities/hoc/withPermissions';
import { ContextMenuTriggerView, ContextMenuView, MenuItemView, LabelView, SubMenuView } from './view';

export const ContextMenu = (props: any) => {
	const { ...rest } = props;
	return <ContextMenuView {...rest} />;
};

export const ContextMenuTrigger = (props: any) => {
	const { ...rest } = props;
	return <ContextMenuTriggerView {...rest} />;
};

export const MenuItem: any = MenuItemView;
export const SubMenu: any = SubMenuView;
export const Label: any = LabelView;
