//import { DocAvatar as Avatar } from './AvatarDoc';
import React, { useRef, useState } from 'react';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Sidebar, SidebarGroup, SidebarGroupProps, SidebarItem, SideBarProps } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { focusRing } from '../../../Themes/base/focusRing';
import { useStyletron } from '../../../Themes';
import { Button } from '../../Button';
import { Popover, StatefulPopover } from '../../Popover';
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

export type MenuItem = {
	id: string;
	status: false;
};

const isPopoverOpen = (id: string, popoverStatus: MenuItem[]) => {
	const item = popoverStatus.find((item: MenuItem) => item.id === id);
	if (item) {
		const status = item.status;
		return status;
	}
	return false;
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
		popoverStatus: MenuItem[];
		setPopoverStatus: React.Dispatch<React.SetStateAction<MenuItem[]>>;
	} & React.ComponentProps<typeof SidebarItem>;

	function SidebarMenuItem(props: SidebarMenuItemProps) {
		const { id, isCollapsible = true, subItems, popoverStatus, setPopoverStatus } = props;
		const menuId = useUID();
		const [isOpened, setIsOpened] = React.useState(false);
		const spanRefPPG = useRef(null);

		const setPopoverStatusById = (id: string, status: boolean) => {
			setPopoverStatus((prevStatus: MenuItem[]) => {
				return prevStatus.map((item: MenuItem) => {
					if (item.id === id) {
						return { ...item, status };
					}
					return item;
				});
			});
		};

		// Checks if an html has an ancestor with the given ID, only checks it 5 times
		const hasParentWithId = (element: HTMLElement, parentId: string) => {
			let parent = element?.parentNode as HTMLElement;
			let iterations = 0;

			if (parent) {
				while (parent !== null && iterations < 5) {
					if (parent.id === parentId) {
						return true;
					}
					parent = parent.parentNode as HTMLElement;
					iterations++;
				}
			}

			return false;
		};

		const handleClickOutside = (element: HTMLElement) => {
			if (hasParentWithId(element, 'submenu-1')) {
				setPopoverStatusById('submenu-1', true);
			} else if (hasParentWithId(element, 'submenu-2')) {
				setPopoverStatusById('submenu-1', false);
				setPopoverStatusById('submenu-2', true);
			} else if (hasParentWithId(element, 'submenu-3')) {
				setPopoverStatusById('submenu-3', true);
			} else if (hasParentWithId(element, 'submenu-4')) {
				setPopoverStatusById('submenu-4', true);
			} else if (hasParentWithId(element, 'submenu-5')) {
				setPopoverStatusById('submenu-5', true);
			} else if (hasParentWithId(element, 'submenu-6')) {
				setPopoverStatusById('submenu-6', true);
			}
		};

		return (
			<div ref={spanRefPPG} id={id}>
				<Popover
					inverted
					ignoreBoundary
					autoFocus={false}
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
					isOpen={isPopoverOpen(id, popoverStatus)}
					onClick={() => {
						setPopoverStatusById(id, true);
					}}
					onEsc={() => setPopoverStatusById(id, false)}
					onClickOutside={e => {
						setPopoverStatusById(id, false);
						handleClickOutside(e.target as HTMLElement);
					}}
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
				</Popover>
			</div>
		);
	}

	const [popoverStatus, setPopoverStatus] = useState<MenuItem[]>([
		{ id: 'submenu-1', status: false },
		{ id: 'submenu-2', status: false },
		{ id: 'submenu-3', status: false },
		{ id: 'submenu-4', status: false },
		{ id: 'submenu-5', status: false },
		{ id: 'submenu-6', status: false },
	]);

	return (
		<div className={css(sideBarContainerStyle)}>
			<div
				className={css({
					background: 'var(--epods-bg)',
					boxShadow,
					height: '100%',
				})}
			>
				<Sidebar asOverlay defaultIsCollapsed expandAsOverlay onlyExpandOnClick>
					<SidebarGroup aria-label="Primary">
						<SidebarMenuItem
							icon="account_balance"
							hasTooltip={true}
							id="submenu-1"
							isCollapsible={true}
							popoverStatus={popoverStatus}
							setPopoverStatus={setPopoverStatus}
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
							Submenu 1
						</SidebarMenuItem>
						<SidebarMenuItem
							icon="account_balance"
							id="submenu-2"
							isCollapsible={true}
							popoverStatus={popoverStatus}
							setPopoverStatus={setPopoverStatus}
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
											id="submenu-3"
											isCollapsible={false}
											popoverStatus={popoverStatus}
											setPopoverStatus={setPopoverStatus}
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
															id="submenu-4"
															isCollapsible={false}
															popoverStatus={popoverStatus}
															setPopoverStatus={setPopoverStatus}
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
															Submenu 4
														</SidebarMenuItem>
													</SidebarGroup>
												</div>
											)}
										>
											Submenu 3
										</SidebarMenuItem>
										<SidebarMenuItem
											icon="account_balance"
											id="submenu-5"
											isCollapsible={false}
											popoverStatus={popoverStatus}
											setPopoverStatus={setPopoverStatus}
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
											Submenu 5
										</SidebarMenuItem>
									</SidebarGroup>
								</div>
							)}
						>
							Submenu 2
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
