import React from 'react';
import { Shell } from '..';
import { Button } from '../../Button';
import { Header } from '../../Header';
import { DocDrawer as Drawer } from '../../Drawer/storybook/DrawerDoc';
import { OuterDrawerComponent } from './FlexLayoutSamples/OuterDrawerComponent';
import { Sidebar, SidebarItem, SidebarGroup } from '../../Sidebar';
import { Input } from '../../Input';
import { useStyletron } from '../../../Themes';
import logo from './assets/logo.gif';
import {
	useKeyboardShortcut,
	KeyboardShortcutsProvider,
	ShortcutsPanel,
	SHORTCUT_PANEL_SHORTCUT,
} from '../../../Lib/KeyboardShortcuts';
import { Tooltip } from '../../Tooltip';
import { InnerTabComponentA } from './FlexLayoutSamples/InnerTabComponentA';
import { InnerTabComponentB } from './FlexLayoutSamples/InnerTabComponentB';

export default {
	title: 'Experimental/Shell',
	component: Shell,
	argTypes: {},
	parameters: {
		layout: 'fullscreen',
		docs: {
			description: {
				component: '',
			},
		},
	},
};

enum UtilityPanels {
	KeyboardShortcuts,
	Settings,
	Help,
}
export function ShellV2() {
	const [css]: any = useStyletron();
	const [activeDrawer, setActiveDrawer] = React.useState<UtilityPanels | null>(null);
	const { keys } = useKeyboardShortcut({
		id: 'TOGGLE_SHORTCUTS_PANEL',
		handler: () => {
			if (activeDrawer === UtilityPanels.KeyboardShortcuts) {
				setActiveDrawer(null);
			} else {
				setActiveDrawer(UtilityPanels.KeyboardShortcuts);
			}
		},
	});

	return (
		<Shell
			componentMap={{ componentA: InnerTabComponentA, componentB: InnerTabComponentB }}
			sidebar={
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
							This is a very very long menu item
						</SidebarItem>
					</SidebarGroup>
				</Sidebar>
			}
			header={({ isKeyboardShortcutsDrawerOpened, toggleKeyboardShortcutDrawer }) => (
				<Header
					className="flex-shrink-0"
					leftSide={<img src={logo} alt="EPO logo" className="h-100" />}
					rightSide={
						<div className="d-flex align-items-center h-100">
							<Input
								placeholder="Placeholder"
								clearable
								value=""
								aria-label="Real label"
								iconBefore="search"
								className="w-22-24"
							/>

							<Tooltip content={`Keyboard Shortcuts (${keys})`} placement="bottom">
								<div className="h-100">
									<Button
										theme="toggle"
										size="large"
										iconBefore="keyboard"
										className="h-100 px-l border-0 rounded-0"
										isSelected={activeDrawer === UtilityPanels.KeyboardShortcuts}
										onClick={() => {
											setActiveDrawer(UtilityPanels.KeyboardShortcuts);
											toggleKeyboardShortcutDrawer();
										}}
									/>
								</div>
							</Tooltip>

							<Button
								theme="toggle"
								size="large"
								iconBefore="help_outline"
								className="h-100 px-l border-0 rounded-0"
								isSelected={activeDrawer === UtilityPanels.Help}
								onClick={() => setActiveDrawer(UtilityPanels.Help)}
							/>
							<Button
								theme="toggle"
								size="large"
								iconBefore="settings"
								className="h-100 px-l border-0 rounded-0"
								isSelected={activeDrawer === UtilityPanels.Settings}
								onClick={() => setActiveDrawer(UtilityPanels.Settings)}
							/>
							<Button theme="toggle" className="h-100 border-0 rounded-0">
								<span
									className={css({
										padding: '0.7rem',
										fontSize: '1.4rem',
										borderRadius: '50%',
										color: 'var(--epods--color-white)',
										lineHeight: '1.8rem',
										backgroundColor: 'var(--epods--color-bluegrey-500)',
									})}
								>
									AB
								</span>
							</Button>
						</div>
					}
				/>
			)}
			other={
				<Drawer
					showBackdrop={false}
					anchor="right"
					isOpen={activeDrawer !== null}
					onClose={() => setActiveDrawer(null)}
					overrides={{
						DrawerBody: {
							style: {
								margin: '0 !important',
							},
						},
						Close: {
							style: {
								position: 'absolute',
							},
						},
					}}
				>
					{activeDrawer === UtilityPanels.KeyboardShortcuts ? <ShortcutsPanel id={'DEMO'} /> : null}
					{activeDrawer === UtilityPanels.Help ? <h1>Help Panel goes here</h1> : null}
					{activeDrawer === UtilityPanels.Settings ? (
						<>
							<h1 className="m-m">Manage Flex layout tabs from outside</h1>
							<OuterDrawerComponent />
						</>
					) : null}
				</Drawer>
			}
		>
			{/* TODO: children aren't used */}
			<p>Children go here</p>
		</Shell>
	);
}
const KEYBOARD_SHORTCUT_PROVIDER_DECORATOR = Story => (
	<KeyboardShortcutsProvider id="DEMO" allShortcuts={[SHORTCUT_PANEL_SHORTCUT]} disableManagement>
		<Story />
	</KeyboardShortcutsProvider>
);
ShellV2.decorators = [KEYBOARD_SHORTCUT_PROVIDER_DECORATOR];
