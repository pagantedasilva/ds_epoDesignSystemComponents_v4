//import { DocAvatar as Avatar } from './AvatarDoc';
import React from 'react';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Sidebar, SidebarGroup, SidebarGroupProps, SidebarItem, SideBarProps } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { focusRing } from '../../../Themes/base/focusRing';
import { useStyletron } from '../../../Themes';
import { Button } from '../../Button';
import { StatefulPopover } from '../../Popover';
import { useUID } from 'react-uid';

export default {
	title: 'Navigation/Sidebar/Patterns/NestedSubmenus',
	component: Sidebar,
	parameters: {
		docs: {
			page: () => (
				<div className="docstable">
					<style>{playgroundStyles}</style>
					<Primary />
				</div>
			),
			source: {
				type: 'code',
				code: ` TODO`,
			},
		},
	},
};

export const NestedSubmenus = () => {
	const [css] = useStyletron();
	const boxShadow = '3px 0px 3px -3px gray';
	const sideBarContainerStyle = {
		background: '#fafafa',
		height: '600px',
		display: 'flex',
		color: 'var(--epods--color-grey-950)',
	};

	type SidebarMenuItemProps = {
		id: string;
		isCollapsible: boolean;
		subItems(props: { groupProps: React.ComponentProps<'nav'> }): React.ReactElement<SidebarGroupProps>;
	} & React.ComponentProps<typeof SidebarItem>;

	function SidebarMenuItem(props: SidebarMenuItemProps) {
		const menuId = useUID();
		const [isOpened, setIsOpened] = React.useState(false);

		return (
			<StatefulPopover
				inverted
				ignoreBoundary
				autoFocus={true}
				focusLock={true}
				content={() =>
					props.subItems({
						groupProps: {
							id: menuId,
						},
					})
				}
				placement="rightTop"
				accessibilityType={'none'}
				triggerType={'click'}
				onOpen={() => setIsOpened(true)}
				onClose={() => setIsOpened(false)}
			>
				{/* for some reason, we do need a div in here,
					otherwise, baseweb doesn't correctly position
					the layer */}

				<div>
					<SidebarItem
						as="button"
						{...props}
						hasSubitems
						aria-expanded={isOpened}
						aria-controls={menuId}
						icon={props.icon}
						isCollapsible={props.isCollapsible}
						className="test-classname"
					>
						{props.children}
					</SidebarItem>
				</div>
			</StatefulPopover>
		);
	}
	return (
		<div className={css(sideBarContainerStyle)}>
			<div
				className={css({
					background: 'var(--epods-bg)',
					boxShadow,
					height: '100%',
				})}
			>
				<Sidebar asOverlay defaultIsCollapsed>
					<SidebarGroup aria-label="Primary">
						<SidebarMenuItem
							icon="account_balance"
							hasTooltip={true}
							id="sidebar-item-1-item-trigger"
							isCollapsible={true}
							subItems={({ groupProps }) => (
								<div className={css({ width: '250px' })}>
									<SidebarGroup {...groupProps} aria-label={'sub group'}>
										<SidebarItem hasTooltip={false} isCollapsible={false} href="javascript:void(0)">
											Sub item 1
										</SidebarItem>
										<SidebarItem hasTooltip={false} isCollapsible={false} href="javascript:void(0)">
											Sub item 2
										</SidebarItem>
									</SidebarGroup>
								</div>
							)}
						>
							Menu
						</SidebarMenuItem>
						<SidebarMenuItem
							icon="account_balance"
							id="sidebar-item-1-item-trigger"
							isCollapsible={true}
							subItems={({ groupProps }) => (
								<div className={css({ width: '250px' })}>
									<SidebarGroup {...groupProps} aria-label={'sub group'}>
										<SidebarItem hasTooltip={false} isCollapsible={false} href="javascript:void(0)">
											Sub item 1
										</SidebarItem>
										<SidebarItem hasTooltip={false} isCollapsible={false} href="javascript:void(0)">
											Sub item 2
										</SidebarItem>
										<SidebarMenuItem
											icon="account_balance"
											id="sidebar-item-1-subItem-trigger"
											isCollapsible={false}
											subItems={({ groupProps }) => (
												<div className={css({ width: '250px' })}>
													<SidebarGroup {...groupProps} aria-label={'sub group'}>
														<SidebarItem
															hasTooltip={false}
															isCollapsible={false}
															href="javascript:void(0)"
														>
															Sub item 1
														</SidebarItem>
														<SidebarItem
															hasTooltip={false}
															isCollapsible={false}
															href="javascript:void(0)"
														>
															Sub item 2
														</SidebarItem>
														<SidebarMenuItem
															icon="account_balance"
															id="sidebar-item-1-subItem-trigger"
															isCollapsible={false}
															subItems={({ groupProps }) => (
																<div className={css({ width: '250px' })}>
																	<SidebarGroup
																		{...groupProps}
																		aria-label={'sub group'}
																	>
																		<SidebarItem
																			hasTooltip={false}
																			isCollapsible={false}
																			href="javascript:void(0)"
																		>
																			Sub item 1
																		</SidebarItem>
																		<SidebarItem
																			hasTooltip={false}
																			isCollapsible={false}
																			href="javascript:void(0)"
																		>
																			Sub item 2
																		</SidebarItem>
																	</SidebarGroup>
																</div>
															)}
														>
															Menu
														</SidebarMenuItem>
													</SidebarGroup>
												</div>
											)}
										>
											Menu
										</SidebarMenuItem>
										<SidebarMenuItem
											icon="account_balance"
											id="sidebar-item-1-subItem-trigger"
											isCollapsible={false}
											subItems={({ groupProps }) => (
												<div className={css({ width: '250px' })}>
													<SidebarGroup {...groupProps} aria-label={'sub group'}>
														<SidebarItem
															hasTooltip={false}
															isCollapsible={false}
															href="javascript:void(0)"
														>
															Sub item 1
														</SidebarItem>
														<SidebarItem
															hasTooltip={false}
															isCollapsible={false}
															href="javascript:void(0)"
														>
															Sub item 2
														</SidebarItem>
													</SidebarGroup>
												</div>
											)}
										>
											Menu
										</SidebarMenuItem>
									</SidebarGroup>
								</div>
							)}
						>
							Menu
						</SidebarMenuItem>
					</SidebarGroup>
				</Sidebar>
			</div>
			<div className={'p-m ' + css({ display: 'flex', flex: '1' })}>
				<p>
					Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore
					et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
					aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse
					cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
					culpa qui officia deserunt mollit anim id est laborum.
				</p>
			</div>
		</div>
	);
};
