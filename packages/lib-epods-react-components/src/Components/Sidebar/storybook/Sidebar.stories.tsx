import { StatefulPopover } from '../../Popover';
import React from 'react';
import { useUID } from 'react-uid';
import { Sidebar, SidebarItem, SidebarGroup, SidebarGroupProps, SideBarProps } from '../';
import { useStyletron } from '../../../Themes';

export default {
	title: 'Navigation/Sidebar',
	parameters: {
		// layout: 'fullscreen',
		docs: {
			source: {
				type: 'code', // It shows all code of story not only the button definition
			},
		},
	},
};

const boxShadow = '3px 0px 3px -3px gray';
const sideBarContainerStyle = {
	background: '#fafafa',
	height: '600px',
	display: 'flex',
	color: 'var(--epods--color-grey-950)',
};

export const OnlyTopLinks = () => {
	const [css] = useStyletron();

	return (
		<div className={css(sideBarContainerStyle)}>
			<div
				className={css({
					background: 'var(--epods-bg)',
					boxShadow,
					height: '100%',
				})}
			>
				<Sidebar>
					<SidebarGroup aria-label="Actions">
						<SidebarItem icon="account_balance" href="javascript:void(0)">
							Menu item
						</SidebarItem>
						<SidebarItem icon="account_balance" href="javascript:void(0)" isactive="true">
							Medium menu item
						</SidebarItem>
						<SidebarItem icon="account_balance" href="javascript:void(0)">
							This is a long menu item
						</SidebarItem>
						<SidebarItem icon="account_balance" href="javascript:void(0)">
							This is a very very long menu item, This is a very very long menu item
						</SidebarItem>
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

export const OnlyBottomLinks = () => {
	const [css] = useStyletron();

	return (
		<div className={css(sideBarContainerStyle)}>
			<div
				className={css({
					background: 'var(--epods-bg)',
					boxShadow,
					height: '100%',
				})}
			>
				<Sidebar
					bottomGroup={
						<SidebarGroup aria-label="Actions">
							<SidebarItem icon="account_balance" href="javascript:void(0)">
								Menu item
							</SidebarItem>
							<SidebarItem icon="account_balance" href="javascript:void(0)">
								Medium menu item
							</SidebarItem>
							<SidebarItem icon="account_balance" href="javascript:void(0)">
								This is a long menu item
							</SidebarItem>
							<SidebarItem icon="account_balance" href="javascript:void(0)">
								This is a very very long menu item, This is a very very long menu item
							</SidebarItem>
						</SidebarGroup>
					}
				/>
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

export const TopAndBottomLinks = () => {
	const [css] = useStyletron();

	return (
		<div className={css(sideBarContainerStyle)}>
			<div
				className={css({
					background: 'var(--epods-bg)',
					boxShadow,
					height: '100%',
				})}
			>
				<Sidebar
					bottomGroup={
						<SidebarGroup aria-label="Actions">
							<SidebarItem icon="account_balance" href="javascript:void(0)">
								Menu item
							</SidebarItem>
							<SidebarItem icon="account_balance" href="javascript:void(0)">
								Medium menu item
							</SidebarItem>
							<SidebarItem icon="account_balance" href="javascript:void(0)">
								This is a long menu item
							</SidebarItem>
							<SidebarItem icon="account_balance" href="javascript:void(0)">
								This is a very very long menu item, This is a very very long menu item
							</SidebarItem>
						</SidebarGroup>
					}
				>
					<SidebarGroup aria-label="Primary">
						<SidebarItem icon="account_balance" href="javascript:void(0)">
							Menu item
						</SidebarItem>
						<SidebarItem icon="account_balance" href="javascript:void(0)" isactive="true">
							Medium menu item
						</SidebarItem>
						<SidebarItem icon="account_balance" href="javascript:void(0)">
							This is a long menu item
						</SidebarItem>
						<SidebarItem icon="account_balance" href="javascript:void(0)">
							This is a very very long menu item, This is a very very long menu item
						</SidebarItem>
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

export const MultipleTopAndBottomLinks = () => {
	const [css] = useStyletron();

	return (
		<div className={css(sideBarContainerStyle)}>
			<div
				className={css({
					background: 'var(--epods-bg)',
					boxShadow,
					height: '100%',
				})}
			>
				<Sidebar
					bottomGroup={
						<SidebarGroup aria-label="Actions">
							<SidebarItem icon="account_balance" href="javascript:void(0)">
								Menu item
							</SidebarItem>
							<SidebarItem icon="account_balance" href="javascript:void(0)">
								Medium menu item
							</SidebarItem>
							<SidebarItem icon="account_balance" href="javascript:void(0)">
								This is a long menu item
							</SidebarItem>
							<SidebarItem icon="account_balance" href="javascript:void(0)">
								This is a very very long menu item, This is a very very long menu item
							</SidebarItem>
						</SidebarGroup>
					}
				>
					<SidebarGroup aria-label="Primary">
						<SidebarItem icon="account_balance" href="javascript:void(0)">
							Menu item
						</SidebarItem>
						<SidebarItem icon="account_balance" href="javascript:void(0)" isactive="true">
							Medium menu item
						</SidebarItem>
						<SidebarItem icon="account_balance" href="javascript:void(0)">
							This is a long menu item
						</SidebarItem>
						<SidebarItem icon="account_balance" href="javascript:void(0)">
							This is a very very long menu item, This is a very very long menu item
						</SidebarItem>
					</SidebarGroup>
					<SidebarGroup aria-label="Secondary">
						<SidebarItem icon="account_balance" href="javascript:void(0)">
							Menu item
						</SidebarItem>
						<SidebarItem icon="account_balance" href="javascript:void(0)">
							Medium menu item
						</SidebarItem>
						<SidebarItem icon="account_balance" href="javascript:void(0)">
							This is a long menu item
						</SidebarItem>
						<SidebarItem icon="account_balance" href="javascript:void(0)">
							This is a very very long menu item, This is a very very long menu item
						</SidebarItem>

						<SidebarItem icon="account_balance" href="javascript:void(0)">
							Menu item
						</SidebarItem>
						<SidebarItem icon="account_balance" href="javascript:void(0)">
							Medium menu item
						</SidebarItem>
						<SidebarItem icon="account_balance" href="javascript:void(0)">
							This is a long menu item
						</SidebarItem>
						<SidebarItem icon="account_balance" href="javascript:void(0)">
							This is a very very long menu item, This is a very very long menu item
						</SidebarItem>
						<SidebarItem icon="account_balance" href="javascript:void(0)">
							Menu item
						</SidebarItem>
						<SidebarItem icon="account_balance" href="javascript:void(0)">
							Medium menu item
						</SidebarItem>
						<SidebarItem icon="account_balance" href="javascript:void(0)">
							This is a long menu item
						</SidebarItem>
						<SidebarItem icon="account_balance" href="javascript:void(0)">
							This is a very very long menu item, This is a very very long menu item
						</SidebarItem>

						<SidebarItem icon="account_balance" href="javascript:void(0)">
							Menu item
						</SidebarItem>
						<SidebarItem icon="account_balance" href="javascript:void(0)">
							Medium menu item
						</SidebarItem>
						<SidebarItem icon="account_balance" href="javascript:void(0)">
							This is a long menu item
						</SidebarItem>
						<SidebarItem icon="account_balance" href="javascript:void(0)">
							This is a very very long menu item, This is a very very long menu item
						</SidebarItem>
						<SidebarItem icon="account_balance" href="javascript:void(0)">
							Menu item
						</SidebarItem>
						<SidebarItem icon="account_balance" href="javascript:void(0)">
							Medium menu item
						</SidebarItem>
						<SidebarItem icon="account_balance" href="javascript:void(0)">
							This is a long menu item
						</SidebarItem>
						<SidebarItem icon="account_balance" href="javascript:void(0)">
							This is a very very long menu item, This is a very very long menu item
						</SidebarItem>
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

export const LinksAndButtons = () => {
	const [css] = useStyletron();

	return (
		<div className={css(sideBarContainerStyle)}>
			<div
				className={css({
					background: 'var(--epods-bg)',
					boxShadow,
					height: '100%',
				})}
			>
				<Sidebar>
					<SidebarGroup aria-label="Primary">
						<SidebarItem icon="account_balance" as="button">
							Button item
						</SidebarItem>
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

export const WithReactRouter = () => {
	const [css] = useStyletron();
	// This component simulates the React Router's <Link />
	function FakeLink({ to, ...rest }: { to: string } & React.ComponentProps<'span'>) {
		return <span data-to={to} {...rest} />;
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
				<Sidebar>
					<SidebarGroup aria-label="Primary">
						<SidebarItem icon="account_balance" as={FakeLink} to="#">
							Router link item
						</SidebarItem>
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

type SidebarMenuItemProps = {
	id: string;
	subItems(props: { groupProps: React.ComponentProps<'nav'> }): React.ReactElement<SidebarGroupProps>;
} & React.ComponentProps<typeof SidebarItem>;

export const WithMenuItem = () => {
	const [css] = useStyletron();
	function SidebarMenuItem(props: SidebarMenuItemProps) {
		const menuId = useUID();
		const [isOpened, setIsOpened] = React.useState(false);

		return (
			<StatefulPopover
				// renderAll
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
						aria-expanded={isOpened}
						aria-controls={menuId}
						icon={props.icon}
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
				<Sidebar>
					<SidebarGroup aria-label="Primary">
						<SidebarMenuItem
							icon="account_balance"
							// hasTooltip={false}
							id="sidebar-item-1-item-trigger"
							subItems={({ groupProps }) => (
								<SidebarGroup {...groupProps} aria-label={'sub group'}>
									<SidebarItem hasTooltip={false} isCollapsible={false} href="javascript:void(0)">
										Sub item 1
									</SidebarItem>
									<SidebarItem hasTooltip={false} isCollapsible={false} href="javascript:void(0)">
										Sub item 2
									</SidebarItem>
									<SidebarItem hasTooltip={false} isCollapsible={false} href="javascript:void(0)">
										Sub item 3
									</SidebarItem>
								</SidebarGroup>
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

export const SidebarWithOverlay = () => {
	const [css] = useStyletron();

	return (
		<div className={css(sideBarContainerStyle)}>
			<div
				className={css({
					background: 'var(--epods-bg)',
					boxShadow,
					height: '100%',
				})}
			>
				<Sidebar asOverlay>
					<SidebarGroup aria-label="Actions">
						<SidebarItem icon="account_balance" href="javascript:void(0)">
							Menu item
						</SidebarItem>
						<SidebarItem icon="account_balance" href="javascript:void(0)" isactive="true">
							Medium menu item
						</SidebarItem>
						<SidebarItem icon="account_balance" href="javascript:void(0)">
							This is a long menu item
						</SidebarItem>
						<SidebarItem icon="account_balance" href="javascript:void(0)">
							This is a very very long menu item, This is a very very long menu item
						</SidebarItem>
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

export const SidebarSizing = () => {
	const [css] = useStyletron();

	return (
		<div className={css(sideBarContainerStyle)}>
			<div
				className={css({
					background: 'var(--epods-bg)',
					boxShadow,
					height: '100%',
				})}
			>
				<Sidebar
					size="compact"
					bottomGroup={
						<SidebarGroup aria-label="Actions">
							<SidebarItem icon="account_balance" href="javascript:void(0)">
								Menu item
							</SidebarItem>
							<SidebarItem icon="account_balance" href="javascript:void(0)">
								Medium menu item
							</SidebarItem>
							<SidebarItem icon="account_balance" href="javascript:void(0)">
								This is a long menu item
							</SidebarItem>
							<SidebarItem icon="account_balance" href="javascript:void(0)">
								This is a very very long menu item, This is a very very long menu item
							</SidebarItem>
						</SidebarGroup>
					}
				>
					<SidebarGroup aria-label="Primary">
						<SidebarItem icon="account_balance" href="javascript:void(0)">
							Menu item
						</SidebarItem>
						<SidebarItem icon="account_balance" href="javascript:void(0)" isactive="true">
							Medium menu item
						</SidebarItem>
						<SidebarItem icon="account_balance" href="javascript:void(0)">
							This is a long menu item
						</SidebarItem>
						<SidebarItem icon="account_balance" href="javascript:void(0)">
							This is a very very long menu item, This is a very very long menu item
						</SidebarItem>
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

export const PlaygroundLite = ({ widthExpanded = '300px', defaultIsCollapsed = false, ...args }: SideBarProps) => {
	const [css] = useStyletron();

	return (
		<div className={css({ backgroundColor: 'var(--epods--color-bg-canvas)', height: '600px', display: 'flex', overflow: 'hidden' })}>
			<div
				className={css({
					backgroundColor: 'var(--epods--color-bg)',
					height: '100%',
					/* overflowX: 'hidden',
					overflowY: 'hidden', */
				})}
			>
				<Sidebar
					{...args}
					className="  "
					widthExpanded={widthExpanded}
					defaultIsCollapsed={defaultIsCollapsed}
					bottomGroup={
						<SidebarGroup aria-label="Actions" className={`border-top border-light`}>
							<SidebarItem icon="mode_edit" href="javascript:void(0)">
								Menu item
							</SidebarItem>
							<SidebarItem icon="mode_edit" href="javascript:void(0)">
								Medium menu item
							</SidebarItem>
							<SidebarItem icon="mode_edit" href="javascript:void(0)">
								This is a long menu item
							</SidebarItem>
							<SidebarItem icon="mode_edit" href="javascript:void(0)">
								This is a very very long menu item, This is a very very long menu item
							</SidebarItem>
						</SidebarGroup>
					}
				>
					<SidebarGroup aria-label="Primary" className={`border-bottom border-light`}>
						<SidebarItem icon="mode_edit" href="javascript:void(0)">
							Menu item
						</SidebarItem>
						<SidebarItem icon="mode_edit" href="javascript:void(0)" isactive="true">
							Medium menu item
						</SidebarItem>
						<SidebarItem icon="mode_edit" href="javascript:void(0)">
							This is a long menu item
						</SidebarItem>
						<SidebarItem icon="mode_edit" href="javascript:void(0)">
							This is a very very long menu item, This is a very very long menu item
						</SidebarItem>
					</SidebarGroup>
				</Sidebar>
			</div>
			<div className={css({ display: 'flex', flex: '1' }) + ' border border-light border-left-0 '}>
				<div className={`p-m m-m bg border border-light rounded`}>
					<p>
						Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore
						et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
						aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse
						cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
						culpa qui officia deserunt mollit anim id est laborum.
					</p>
				</div>
			</div>
		</div>
	);
};