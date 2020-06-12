import React, { useState, useEffect, useLayoutEffect } from 'react';
import { ThemeProvider } from 'baseui';
import { Theme } from '../../themes/epo/ThemeProvider';
import { Header } from '../header';
import { SideBar } from '../side-bar';
import { Grid, HeaderSection, MenuSection, MainSection } from './styles';
import { IDummyProps } from './types';
import { useWindowSize } from '../../utils/hooks/hooks';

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
							widthExpanded={props.menuWidthExpanded}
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
