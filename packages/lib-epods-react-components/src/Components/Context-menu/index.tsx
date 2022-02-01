import React from 'react';
import {
	ContextMenuTriggerView,
	ContextMenuView,
	ContextMenuListView,
	MenuItemView,
	LabelView,
	SubMenuView,
	SplitSubMenuView,
	TagSubMenuView,
} from './view';

export const ContextMenu = (props: any) => {
	const { ...rest } = props;
	return <ContextMenuView {...rest} />;
};

export const ContextMenuList = (props: any) => {
	const { ...rest } = props;
	return <ContextMenuListView {...rest} />;
};

export const ContextMenuTrigger = (props: any) => {
	const { ...rest } = props;
	return <ContextMenuTriggerView {...rest} />;
};

export const MenuItem: any = MenuItemView;
export const SubMenu: any = SubMenuView;
export const Label: any = LabelView;
export const SplitSubMenu: any = SplitSubMenuView;
export const TagSubMenu: any = TagSubMenuView;
