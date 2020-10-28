import React, { useState, useEffect } from 'react';
import { Drawer } from '../drawer';
import { Button } from '../button';
import { ThemeProvider } from 'baseui';
import { Theme } from '../../themes/epo/ThemeProvider';
import {
	StyledHeader,
	StyledTitleSection,
	StyledTitleContainer,
	StyledActionsSection,
	StyledTitle,
	StyledCenterSection,
	StyledLeftSection,
	Separator,
	StyledCenterInternalSection,
	StyledLeftSections,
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
				<div style={StyledTitleSection()}>
					{props.isDrawer && (
						<Button
							iconAfter={width > 1279 ? 'apps' : 'menu'}
							theme="minimal"
							onClick={() => handleStateDrawer(true)}
							spacing="m-m"
						></Button>
					)}
					<div style={StyledTitleContainer()}>
						<StyledTitle>{props.appName}</StyledTitle>
					</div>
				</div>
				<StyledLeftSections>
					<StyledLeftSection>
						<StyledCenterInternalSection>{props.leftSection}</StyledCenterInternalSection>
					</StyledLeftSection>
					{props.left2Section && (
						<StyledLeftSection>
							<StyledCenterInternalSection>{props.left2Section}</StyledCenterInternalSection>
						</StyledLeftSection>
					)}
					{props.left3Section && (
						<StyledLeftSection>
							<StyledCenterInternalSection>{props.left3Section}</StyledCenterInternalSection>
						</StyledLeftSection>
					)}
				</StyledLeftSections>
				<StyledCenterSection>
					<StyledCenterInternalSection>{props.centerSection}</StyledCenterInternalSection>
				</StyledCenterSection>
				<StyledActionsSection>
					<StyledCenterInternalSection>
						{props.right2Section}
						<div>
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
						</div>
						<div>{props.rightSection}</div>
					</StyledCenterInternalSection>
				</StyledActionsSection>
				{props.isDrawer && (
					<Drawer
						onClose={() => handleStateDrawer(false)}
						isOpen={isOpenDrawer}
						anchor={'left'}
						title={props.appName}
						showBackdrop={props.drawerShowBackdrop}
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
						{props.drawerChildren}
					</Drawer>
				)}
			</StyledHeader>
		</ThemeProvider>
	);
};
