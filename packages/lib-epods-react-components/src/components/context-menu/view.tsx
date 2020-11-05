import React, { useEffect, useRef, useState } from 'react';
import './styles.scss';
import './styles-theme.scss';
import { Theme } from 'themes/epo';
import { BaseProvider } from 'baseui';

import { ContextMenu, ContextMenuTrigger, MenuItem, SubMenu } from 'react-contextmenu';
import { IDummyProps } from './types';

export const ContextMenuView = (props: any) => {
	return (
		<BaseProvider theme={Theme}>
			<ContextMenu {...props} />
		</BaseProvider>
	);
};

export const ContextMenuTriggerView = (props: any) => {
	return (
		<BaseProvider theme={Theme}>
			<ContextMenuTrigger {...props} />
		</BaseProvider>
	);
};
export const MenuItemView: any = MenuItem;

// export const MenuItemView = (props: any) => {
// 	return (
// 		<BaseProvider theme={Theme}>
// 			<MenuItem {...props}>{props.children}</MenuItem>
// 		</BaseProvider>
// 	);
// };
export const SubMenuView: any = SubMenu;

// export const SubMenuView = (props: IDummyProps) => {
// 	return (
// 		<BaseProvider theme={Theme}>
// 			<SubMenu {...props} />
// 		</BaseProvider>
// 	);
// };
