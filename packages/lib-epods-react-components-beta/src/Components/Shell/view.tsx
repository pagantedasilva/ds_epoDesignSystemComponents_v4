import React, { useState, useEffect, useLayoutEffect } from 'react';
import { ThemeProvider } from 'baseui';
import { Header } from '../Header';
import { SideBar } from '../Sidebar';
import { Grid, HeaderSection, MenuSection, MainSection } from './styles';
import { IDummyProps } from './types';
import { Theme } from '../../Themes/epo/themeProvider/ThemeProvider';
import { useWindowSize } from '../../Utilities/utils/hooks/hooks';

export const View = (props: IDummyProps) => {
	const [width] = useWindowSize();

	return (
		<ThemeProvider theme={Theme}>
			<Grid>
				<HeaderSection>
					<Header
						appName={props.headerAppName}
						isDrawer={props.headerDrawer}
						drawerTitle={props.headerDrawerTitle}
						drawerItems={width > 1279 ? props.headerDrawerItems : props.combineDrawerItems}
						headerActions={props.headerActions}
						centerSection={props.headerCenterSection}
						isOpenDrawer={props.headerIsOpenDrawer}
						onOpenDrawer={props.onOpenDrawerHeader}
						drawerItemSelected={props.headerDrawerItemSelected}
					/>
				</HeaderSection>
				{width > 1279 && (
					<MenuSection>
						<SideBar
							items={props.menuItems}
							isExpanded={props.menuIsExpanded}
							title={props.menuTitle}
							itemSelected={props.menuItemSelected}
							alignItems={props.menuAlignItems}
							collapseButton={props.menuCollapseButton}
							scrollable={props.menuScrollable}
						/>
					</MenuSection>
				)}
				<MainSection>{props.children}</MainSection>
			</Grid>
		</ThemeProvider>
	);
};
