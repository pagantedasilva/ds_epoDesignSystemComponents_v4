import React, { useEffect, useRef, useState } from 'react';
import './styles.scss';
import './styles-theme.scss';
import { Theme } from 'themes/epo';
import { BaseProvider } from 'baseui';

import { ContextMenu, ContextMenuTrigger, MenuItem, SubMenu } from 'react-contextmenu';

export const ContextMenuView = (props: any) => {
	return (
		<BaseProvider theme={Theme}>
			<ContextMenu {...props}>{props.children}</ContextMenu>
		</BaseProvider>
	);
};

export const ContextMenuTriggerView = (props: any) => {
	return (
		<BaseProvider theme={Theme}>
			<ContextMenuTrigger {...props}>{props.children}</ContextMenuTrigger>
		</BaseProvider>
	);
};

export const MenuItemView = (props: any) => {
	return (
		<BaseProvider theme={Theme}>
			<MenuItem {...props}>{props.children}</MenuItem>
		</BaseProvider>
	);
};

export const SubMenuView = (props: any) => {
	return (
		<BaseProvider theme={Theme}>
			<SubMenu {...props}>{props.children}</SubMenu>
		</BaseProvider>
	);
};
