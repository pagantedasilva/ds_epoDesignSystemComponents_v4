import React from 'react';
import { withPermissions } from '../../Utilities/hoc/withPermissions';
import { ContextMenuTriggerView, ContextMenuView, MenuItemView, SubMenuView } from './view';

const EpoContextMenu = (props: any) => {
	const { ...rest } = props;
	return <ContextMenuView {...rest} />;
};

const EpoContextMenuTrigger = (props: any) => {
	const { ...rest } = props;
	return <ContextMenuTriggerView {...rest} />;
};

export const MenuItem: any = MenuItemView;
export const SubMenu: any = SubMenuView;

export const ContextMenu = withPermissions(EpoContextMenu);
export const ContextMenuTrigger = withPermissions(EpoContextMenuTrigger);
