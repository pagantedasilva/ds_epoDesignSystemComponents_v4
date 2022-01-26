import { StatefulPopover } from '../../Popover';
import React from 'react';
import { useUID } from 'react-uid';
import { Sidebar, SidebarItem, SidebarGroup, SidebarGroupProps, SideBarProps } from '../';
import { useStyletron } from '../../../Themes';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
export default {
	title: 'Drupal/Navigation/Sidebar',
	component: Sidebar,
	argTypes: {
		widthExpanded: { table: { category: 'Control' }, defaultValue: '300px' },
		defaultIsCollapsed: { table: { category: 'Control' }, defaultValue: false },
		collapseButtonPlacement: { table: { category: 'Control' }, options: ['top', 'bottom'], defaultValue: 'top' },
		fit: { table: { disable: true } },
		items: { table: { disable: true } },
		bottomGroup: { table: { disable: true } },
		onIsCollapsedChange: { table: { disable: true } },
		hideCollapseButton: { table: { category: 'Control' }, defaultValue: false },
		asOverlay: { table: { disable: true } },
		// -----------------------------------
		/* id: { table: { disable: true } },
		key: { table: { disable: true } },
		ref: { table: { disable: true } },
		className: { table: { disable: true } },
		'root-ref': { table: { disable: true } },
		'root-role': { table: { disable: true } },
		'root-tabindex': { table: { disable: true } },
		'root-props': { table: { disable: true } },
		name: { table: { disable: true } },
		tabIndex: { table: { disable: true } },
		'input-props': { table: { disable: true } }, */
	},
	parameters: {
		docs: {
			/* source: {
				type: 'code',
				code: ``,
			}, */
			page: () => (
				<div className="docstable">
					<style>{playgroundStyles}</style>
					<Primary />
					<ArgsTable story={PRIMARY_STORY} />
				</div>
			),
		},
	},
};

export const PlaygroundLite = ({ widthExpanded = '300px', defaultIsCollapsed = false, ...args }: SideBarProps) => {
	const [css] = useStyletron();

	return (
		<div className={css({ backgroundColor: 'var(--epods--color-bg-canvas)', height: '600px', display: 'flex' })}>
			<div
				className={css({
					backgroundColor: 'var(--epods--color-bg)',
					boxShadow: 'var(--epods--box-shadow-third-right)',
					height: '100%',
					overflowX: 'hidden',
					overflowY: 'hidden',
				})}
			>
				<Sidebar
					{...args}
					widthExpanded={widthExpanded}
					defaultIsCollapsed={defaultIsCollapsed}
					bottomGroup={
						<SidebarGroup aria-label="Actions">
							<SidebarItem icon="home" href="javascript:void(0)">
								Menu item
							</SidebarItem>
							<SidebarItem icon="home" href="javascript:void(0)">
								Medium menu item
							</SidebarItem>
							<SidebarItem icon="home" href="javascript:void(0)">
								This is a long menu item
							</SidebarItem>
							<SidebarItem icon="home" href="javascript:void(0)">
								This is a very very long menu item, This is a very very long menu item
							</SidebarItem>
						</SidebarGroup>
					}
				>
					<SidebarGroup aria-label="Primary">
						<SidebarItem icon="home" href="javascript:void(0)">
							Menu item
						</SidebarItem>
						<SidebarItem icon="home" href="javascript:void(0)" isactive="true">
							Medium menu item
						</SidebarItem>
						<SidebarItem icon="home" href="javascript:void(0)">
							This is a long menu item
						</SidebarItem>
						<SidebarItem icon="home" href="javascript:void(0)">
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
