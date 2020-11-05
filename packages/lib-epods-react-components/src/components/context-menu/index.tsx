/**
 * TODO: This component is based on version 2.11.0 of the react-contextMenu library. The left arrow
 * does not work in the latest version (v2.14.0). It is also not possible to nest the components
 * MenuItem and SubMemu because they throw an error ("Child undefined").
 * */
import React from 'react';
import { ISmartProps } from './types';
import { ContextMenuTriggerView, ContextMenuView, MenuItemView, SubMenuView } from './view';
import { withPermissions } from '../../hoc/withPermissions';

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
