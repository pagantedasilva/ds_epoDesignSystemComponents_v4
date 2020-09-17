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
	StyledLeftSection,
	Separator,
	StyledCenterInternalSection,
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
				<StyledLeftSection>
					<StyledCenterInternalSection>
						<div style={{ height: '25px', display: 'block', width: '1px', margin: '0 8px' }}> </div>
						{props.leftSection}
					</StyledCenterInternalSection>
				</StyledLeftSection>
				{props.left2Section && (
					<StyledLeftSection>
						<StyledCenterInternalSection>
							<div
								style={{
									borderLeft: '1px solid #c2c2c2',
									height: '25px',
									display: 'block',
									width: '1px',
									margin: '0 8px',
								}}
							>
								{' '}
							</div>
							<div>{props.left2Section}</div>
						</StyledCenterInternalSection>
					</StyledLeftSection>
				)}
				{props.left3Section && (
					<StyledLeftSection>
						<StyledCenterInternalSection>
							<div
								style={{
									borderLeft: '1px solid #c2c2c2',
									height: '25px',
									display: 'block',
									width: '1px',
									margin: '0 8px',
								}}
							>
								{' '}
							</div>
							<div>{props.left3Section}</div>
						</StyledCenterInternalSection>
					</StyledLeftSection>
				)}
				<StyledCenterSection>
					<StyledCenterInternalSection>{props.centerSection}</StyledCenterInternalSection>
				</StyledCenterSection>
				<StyledActionsSection>
					<StyledCenterInternalSection>
						<div>
							{ props.right2Section }
						</div>
						<div>
							{props.right2Section && (
								<div
									style={{
										borderLeft: '1px solid #c2c2c2',
										height: '25px',
										display: 'block',
										width: '1px',
										margin: '0 8px',
									}}
								>
									{' '}
								</div>
							)}
						</div>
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
