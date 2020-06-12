import React, { useState, useEffect } from 'react';
import { Drawer } from '../drawer';
import { Button } from '../button';
import { ThemeProvider } from 'baseui';
import { Theme } from '../../themes/epo/ThemeProvider';
import {
	StyledHeader,
	StyledTitleSection,
	StyledActionsSection,
	StyledTitle,
	StyledCenterSection,
	Separator,
} from './styles';
import { IDummyProps } from './types';
import { SideBar } from '../side-bar';
import { useWindowSize } from '../../utils/hooks/hooks';

export const View = (props: IDummyProps) => {
	const [isOpenDrawer, setStateDrawer] = useState<boolean | undefined>(false);
	const [width] = useWindowSize();

	useEffect(() => {
		isOpenDrawer !== props.isOpenDrawer ? setStateDrawer(props.isOpenDrawer) : null;
	}, [isOpenDrawer, props.isOpenDrawer]);

	const handleStateDrawer = (state: boolean) => {
		setStateDrawer(state);
		props.onOpenDrawer && props.onOpenDrawer(state);
	};

	return (
		<ThemeProvider theme={Theme}>
			<StyledHeader>
				<StyledTitleSection>
					{props.isDrawer && (
						<Button
							iconAfter={width > 1279 ? 'apps' : 'menu'}
							theme="small minimal"
							onClick={() => handleStateDrawer(true)}
						></Button>
					)}
					<StyledTitle>{props.appName}</StyledTitle>
				</StyledTitleSection>
				<StyledCenterSection>{props.centerSection}</StyledCenterSection>
				<StyledActionsSection>
					{props.headerActions &&
						props.headerActions.map((item: any, index: number) => (
							<Button
								key={index}
								aria-label={item.icon}
								theme="minimal small"
								iconAfter={item.icon}
								onClick={item.action}
							></Button>
						))}
					{props.rightSection}
				</StyledActionsSection>
				{props.isDrawer && (
					<Drawer
						onClose={() => handleStateDrawer(false)}
						isOpen={isOpenDrawer}
						position={'left'}
						title={props.appName}
					>
						<Separator />
						<h4>{props.drawerTitle}</h4>
						<SideBar
							items={props.drawerItems}
							itemSelected={props.drawerItemSelected}
							widthExpanded="100%"
							isExpanded={true}
							collapseButton={false}
						/>
					</Drawer>
				)}
			</StyledHeader>
		</ThemeProvider>
	);
};
