import React, { useEffect, useRef, useState } from 'react';
import './styles.scss';
import './styles-theme.scss';
import { BaseProvider } from 'baseui';

import { ContextMenu, ContextMenuTrigger, MenuItem, SubMenu } from 'react-contextmenu';
import { Theme } from '../../Themes/epo/themeProvider/ThemeProvider';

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

export const SubMenuView: any = SubMenu;
