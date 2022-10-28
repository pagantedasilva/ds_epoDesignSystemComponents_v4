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
		widthExpanded: { table: { category: 'Theme and layout' }, defaultValue: '300px' },
		defaultIsCollapsed: { table: { category: 'Theme and layout' }, defaultValue: false },
		collapseButtonPlacement: { table: { category: 'Theme and layout' }, options: ['top', 'bottom'], defaultValue: 'top' },
		fit: { table: { disable: true } },
		items: { table: { disable: true } },
		bottomGroup: { table: { disable: true } },
		onIsCollapsedChange: { table: { disable: true } },
		hideCollapseButton: { table: { category: 'Theme and layout' }, defaultValue: false },
		asOverlay: { table: { category: 'Theme and layout' }, defaultValue: false },
		fixable: { table: { category: 'Theme and layout' }, control: { type: 'boolean' }, defaultValue: false },
		resizable: { table: { category: 'Theme and layout' }, control: { type: 'boolean' }, defaultValue: false },
		size: {
			table: { category: 'Theme and layout' },
			control: {
				type: 'select',
				options: ['mini', 'compact', 'default', 'large'],
			},
			default: 'default'
		},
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
