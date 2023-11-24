//import { DocAvatar as Avatar } from './AvatarDoc';
import React from 'react';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Sidebar, SidebarGroup, SidebarGroupProps, SidebarItem, SideBarProps, SidebarSplitItem } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { focusRing } from '../../../Themes/base/focusRing';
import { useStyletron } from '../../../Themes';
import { Button } from '../../Button';
import { StatefulPopover } from '../../Popover';
import { useUID } from 'react-uid';

export default {
	title: 'Navigation/Sidebar/Patterns/Split Option',
	component: Sidebar,
	argTypes: {
		size: {
			description: 'Defines the size of the component based on a list of presets',
			table: { category: 'Theme and layout' },
			control: {
				type: 'select',
				options: ['mini', 'compact', 'default'],
			},
			default: 'default',
		},
	},
	args: {
		story: 'prod',
	},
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
				code: `export const SpecialOptions = () => {
	const [css] = useStyletron();

	function FakeLink({ to, ...rest }: { to: string } & React.ComponentProps<'span'>) {
		return <span data-to={to} {...rest} />;
	}

	return (
		<div className={'bg-light d-flex ' + css({ height: '600px', overflow: 'hidden' })}>
			<div
				className={css({
					backgroundColor: 'var(--epods--color-bg)',
					height: '100%',
				})}
			>
				<Sidebar>
					<SidebarGroup aria-label="Primary">
						<SidebarItem icon="mode_edit" as="button">
							Button item
						</SidebarItem>
						<SidebarItem icon="mode_edit" as={FakeLink} to="#">
							Router link item
						</SidebarItem>
					</SidebarGroup>
				</Sidebar>
			</div>
			<div className={'p-m d-flex flex-grow-1'}>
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
};`,
			},
		},
	},
};

export const SplitOption = ({ widthExpanded = '180px', defaultIsCollapsed, ...args }: SideBarProps) => {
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
		subItems(props: { groupProps: React.ComponentProps<'nav'> }): React.ReactElement<SidebarGroupProps>;
	} & React.ComponentProps<typeof SidebarItem>;

	function SidebarMenuItem(props: SidebarMenuItemProps) {
		const menuId = useUID();
		const [isOpened, setIsOpened] = React.useState(false);

		return (
			<SidebarSplitItem
				as="button"
				{...props}
				hasSubitems
				subItems={props.subItems}
				aria-expanded={isOpened}
				aria-controls={menuId}
				icon={props.icon}
				className="test-classname"
			>
				{props.children}
			</SidebarSplitItem>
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
				<Sidebar {...args} widthExpanded={widthExpanded} asOverlay defaultIsCollapsed>
					<SidebarGroup aria-label="Primary">
						<SidebarMenuItem
							icon="account_balance"
							hasTooltip={true}
							id="sidebar-item-1-item-trigger"
							subItems={() => (
								<div className={css({ width: '250px' })}>
									<SidebarGroup aria-label={'sub group'}>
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
								</div>
							)}
						>
							Menu
						</SidebarMenuItem>
						<SidebarMenuItem
							isactive={'true'}
							icon="account_balance"
							id="sidebar-item-1-item-trigger"
							subItems={() => (
								<div className={css({ width: '250px' })}>
									<SidebarGroup aria-label={'sub group'}>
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
								</div>
							)}
						>
							Menu
						</SidebarMenuItem>
						<SidebarMenuItem
							icon="account_balance"
							hasTooltip={true}
							id="sidebar-item-1-item-trigger"
							disabled={true}
							subItems={({ groupProps }) => (
								<div className={css({ width: '250px' })}>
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
								</div>
							)}
						>
							{' '}
							Disabled item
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
