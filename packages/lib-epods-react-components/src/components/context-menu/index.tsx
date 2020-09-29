import React from 'react';
import { IContextMenu } from './types';
import { ContextMenuTriggerView, ContextMenuView, MenuItemView, SubMenuView } from './view';
import { withPermissions } from '../../hoc/withPermissions';

const EpoContextMenu: React.FC<IContextMenu> = (props: any) => {
	const { ...rest } = props;
	return <ContextMenuView {...rest} />;
};

const EpoContextMenuTrigger: React.FC<IContextMenu> = (props: any) => {
	const { ...rest } = props;
	return <ContextMenuTriggerView {...rest} />;
};
const EpoMenuItem: React.FC<IContextMenu> = (props: any) => {
	const { ...rest } = props;
	return <MenuItemView {...rest} />;
};
const EpoSubMenu: React.FC<IContextMenu> = (props: any) => {
	const { ...rest } = props;
	return <SubMenuView {...rest} />;
};

export const ContextMenu = withPermissions(EpoContextMenu);
export const ContextMenuTrigger = withPermissions(EpoContextMenuTrigger);
export const MenuItem = withPermissions(EpoMenuItem);
export const SubMenu = withPermissions(EpoSubMenu);
