import { ACCESSIBILITY_TYPE, StatefulPopover, TRIGGER_TYPE } from 'baseui/popover';
import React from 'react';
import { useUID } from 'react-uid';
import { Sidebar, SidebarItem, SidebarGroup, SidebarGroupProps } from '../';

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

export const OnlyTopLinks = () => (
	<div style={{ height: '600px', width: '300px' }}>
		<Sidebar>
			<SidebarGroup aria-label="Actions">
				<SidebarItem icon="account_balance" href="#">
					Menu Item
				</SidebarItem>
				<SidebarItem icon="account_balance" href="#" isactive="true">
					Medium menu item
				</SidebarItem>
				<SidebarItem icon="account_balance" href="#">
					This is a long menu item
				</SidebarItem>
				<SidebarItem icon="account_balance" href="#">
					This is a very very long menu item, This is a very very long menu item
				</SidebarItem>
			</SidebarGroup>
		</Sidebar>
	</div>
);

export const OnlyBottomLinks = () => (
	<div style={{ height: '600px', width: '300px' }}>
		<Sidebar
			bottomGroup={
				<SidebarGroup aria-label="Actions">
					<SidebarItem icon="account_balance" href="#">
						Menu Item
					</SidebarItem>
					<SidebarItem icon="account_balance" href="#">
						Medium menu item
					</SidebarItem>
					<SidebarItem icon="account_balance" href="#">
						This is a long menu item
					</SidebarItem>
					<SidebarItem icon="account_balance" href="#">
						This is a very very long menu item, This is a very very long menu item
					</SidebarItem>
				</SidebarGroup>
			}
		/>
	</div>
);

export const TopAndBottomLinks = () => (
	<div style={{ height: '600px', width: '300px' }}>
		<Sidebar
			bottomGroup={
				<SidebarGroup aria-label="Actions">
					<SidebarItem icon="account_balance" href="#">
						Menu Item
					</SidebarItem>
					<SidebarItem icon="account_balance" href="#">
						Medium menu item
					</SidebarItem>
					<SidebarItem icon="account_balance" href="#">
						This is a long menu item
					</SidebarItem>
					<SidebarItem icon="account_balance" href="#">
						This is a very very long menu item, This is a very very long menu item
					</SidebarItem>
				</SidebarGroup>
			}
		>
			<SidebarGroup aria-label="Primary">
				<SidebarItem icon="account_balance" href="#">
					Menu Item
				</SidebarItem>
				<SidebarItem icon="account_balance" href="#" isactive="true">
					Medium menu item
				</SidebarItem>
				<SidebarItem icon="account_balance" href="#">
					This is a long menu item
				</SidebarItem>
				<SidebarItem icon="account_balance" href="#">
					This is a very very long menu item, This is a very very long menu item
				</SidebarItem>
			</SidebarGroup>
		</Sidebar>
	</div>
);

export const MultipleTopAndBottomLinks = () => (
	<div style={{ height: '600px', width: '300px' }}>
		<Sidebar
			bottomGroup={
				<SidebarGroup aria-label="Actions">
					<SidebarItem icon="account_balance" href="#">
						Menu Item
					</SidebarItem>
					<SidebarItem icon="account_balance" href="#">
						Medium menu item
					</SidebarItem>
					<SidebarItem icon="account_balance" href="#">
						This is a long menu item
					</SidebarItem>
					<SidebarItem icon="account_balance" href="#">
						This is a very very long menu item, This is a very very long menu item
					</SidebarItem>
				</SidebarGroup>
			}
		>
			<SidebarGroup aria-label="Primary">
				<SidebarItem icon="account_balance" href="#">
					Menu Item
				</SidebarItem>
				<SidebarItem icon="account_balance" href="#" isactive="true">
					Medium menu item
				</SidebarItem>
				<SidebarItem icon="account_balance" href="#">
					This is a long menu item
				</SidebarItem>
				<SidebarItem icon="account_balance" href="#">
					This is a very very long menu item, This is a very very long menu item
				</SidebarItem>
			</SidebarGroup>
			<SidebarGroup aria-label="Secondary">
				<SidebarItem icon="account_balance" href="#">
					Menu Item
				</SidebarItem>
				<SidebarItem icon="account_balance" href="#">
					Medium menu item
				</SidebarItem>
				<SidebarItem icon="account_balance" href="#">
					This is a long menu item
				</SidebarItem>
				<SidebarItem icon="account_balance" href="#">
					This is a very very long menu item, This is a very very long menu item
				</SidebarItem>

				<SidebarItem icon="account_balance" href="#">
					Menu Item
				</SidebarItem>
				<SidebarItem icon="account_balance" href="#">
					Medium menu item
				</SidebarItem>
				<SidebarItem icon="account_balance" href="#">
					This is a long menu item
				</SidebarItem>
				<SidebarItem icon="account_balance" href="#">
					This is a very very long menu item, This is a very very long menu item
				</SidebarItem>
				<SidebarItem icon="account_balance" href="#">
					Menu Item
				</SidebarItem>
				<SidebarItem icon="account_balance" href="#">
					Medium menu item
				</SidebarItem>
				<SidebarItem icon="account_balance" href="#">
					This is a long menu item
				</SidebarItem>
				<SidebarItem icon="account_balance" href="#">
					This is a very very long menu item, This is a very very long menu item
				</SidebarItem>

				<SidebarItem icon="account_balance" href="#">
					Menu Item
				</SidebarItem>
				<SidebarItem icon="account_balance" href="#">
					Medium menu item
				</SidebarItem>
				<SidebarItem icon="account_balance" href="#">
					This is a long menu item
				</SidebarItem>
				<SidebarItem icon="account_balance" href="#">
					This is a very very long menu item, This is a very very long menu item
				</SidebarItem>
				<SidebarItem icon="account_balance" href="#">
					Menu Item
				</SidebarItem>
				<SidebarItem icon="account_balance" href="#">
					Medium menu item
				</SidebarItem>
				<SidebarItem icon="account_balance" href="#">
					This is a long menu item
				</SidebarItem>
				<SidebarItem icon="account_balance" href="#">
					This is a very very long menu item, This is a very very long menu item
				</SidebarItem>
			</SidebarGroup>
		</Sidebar>
	</div>
);

export const LinksAndButtons = () => (
	<div style={{ height: '600px', width: '300px' }}>
		<Sidebar>
			<SidebarGroup aria-label="Primary">
				<SidebarItem icon="account_balance" as="button">
					Menu Item (a button)
				</SidebarItem>
				<SidebarItem icon="account_balance" href="#" isactive="true">
					Medium menu item
				</SidebarItem>
				<SidebarItem icon="account_balance" href="#">
					This is a long menu item
				</SidebarItem>
				<SidebarItem icon="account_balance" href="#">
					This is a very very long menu item, This is a very very long menu item
				</SidebarItem>
			</SidebarGroup>
		</Sidebar>
	</div>
);

export const WithReactRouter = () => {
	// This component simulates the React Router's <Link />
	function FakeLink({ to, ...rest }: { to: string } & React.ComponentProps<'span'>) {
		return <span data-to={to} {...rest} />;
	}

	return (
		<div style={{ height: '600px', width: '300px' }}>
			<Sidebar>
				<SidebarGroup aria-label="Primary">
					<SidebarItem icon="account_balance" as={FakeLink} to="#">
						Menu Item
					</SidebarItem>
					<SidebarItem icon="account_balance" href="#" isactive="true">
						Medium menu item
					</SidebarItem>
					<SidebarItem icon="account_balance" href="#">
						This is a long menu item
					</SidebarItem>
					<SidebarItem icon="account_balance" href="#">
						This is a very very long menu item, This is a very very long menu item
					</SidebarItem>
				</SidebarGroup>
			</Sidebar>
		</div>
	);
};

type SidebarMenuItemProps = {
	id: string;
	subItems(props: { groupProps: React.ComponentProps<'nav'> }): React.ReactElement<SidebarGroupProps>;
} & React.ComponentProps<typeof SidebarItem>;
export const WithMenuItem = () => {
	function SidebarMenuItem(props: SidebarMenuItemProps) {
		const menuId = useUID();
		const [isOpened, setIsOpened] = React.useState(false);

		return (
			<StatefulPopover
				// renderAll
				ignoreBoundary
				autoFocus={true}
				focusLock={true}
				overrides={{
					Body: {
						style: ({ $theme }) => ({
							background: $theme.colors.background,
							// transform: `translateX(100%)`
						}),
					},
				}}
				content={() =>
					props.subItems({
						groupProps: {
							id: menuId,
						},
					})
				}
				placement="rightTop"
				accessibilityType={ACCESSIBILITY_TYPE.none}
				triggerType={TRIGGER_TYPE.click}
				// animateOutTime={0}
				onOpen={() => setIsOpened(true)}
				onClose={() => setIsOpened(false)}
				// initialState={{
				// 	isOpen: true
				// }}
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
		<div style={{ height: '600px', width: '300px' }}>
			<Sidebar>
				<SidebarGroup aria-label="Primary">
					<SidebarMenuItem
						icon="account_balance"
						// hasTooltip={false}
						id="sidebar-item-1-item-trigger"
						subItems={({ groupProps }) => (
							<SidebarGroup {...groupProps} aria-label={'sub group'}>
								<SidebarItem hasTooltip={false} isCollapsible={false} href="#">
									Sub item 1
								</SidebarItem>
								<SidebarItem hasTooltip={false} isCollapsible={false} href="#">
									Sub item 2
								</SidebarItem>
								<SidebarItem hasTooltip={false} isCollapsible={false} href="#">
									Sub item 3
								</SidebarItem>
							</SidebarGroup>
						)}
					>
						Menu
					</SidebarMenuItem>
					<SidebarItem icon="account_balance" href="#" isactive="true">
						Medium menu item
					</SidebarItem>
					<SidebarItem icon="account_balance" href="#">
						This is a long menu item
					</SidebarItem>
					<SidebarItem icon="account_balance" href="#">
						This is a very very long menu item, This is a very very long menu item
					</SidebarItem>
				</SidebarGroup>
			</Sidebar>
		</div>
	);
};
