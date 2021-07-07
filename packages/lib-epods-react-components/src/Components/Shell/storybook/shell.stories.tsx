import React from 'react';
import { Shell } from '..';
import { Button } from '../../Button';
import { Header } from '../../Header';
import { DocDrawer as Drawer } from '../../Drawer/storybook/DrawerDoc';
import { OuterComponent } from '../../../Lib/FlexLayout/OuterComponent';
import { Sidebar, SidebarItem, SidebarGroup } from '../../Sidebar';
import { Input } from '../../Input';
import { useStyletron } from '../../../Themes';
import logo from './assets/logo.gif';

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
	return (
		<Shell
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
				>
					{activeDrawer === UtilityPanels.KeyboardShortcuts ? (
						<h1>Todo: keyboard shortcuts panel go here</h1>
					) : null}
					{activeDrawer === UtilityPanels.Help ? <h1>Help Panel goes here</h1> : null}
					{activeDrawer === UtilityPanels.Settings ? (<><h1>Settings Panels Go here</h1><OuterComponent /></>) : null}
				</Drawer>
			}
		>
			<div style={{ background: 'yellow' }}>
				<h1>This is my appp</h1>
				<p>
					Lorem, ipsum dolor sit amet consectetur adipisicing elit. Minus, perspiciatis placeat. Quidem
					delectus quod ratione, quos soluta repellat non sapiente temporibus minus odit nam at modi nesciunt
					illo voluptas voluptatem.
				</p>
				<p>
					Lorem, ipsum dolor sit amet consectetur adipisicing elit. Minus, perspiciatis placeat. Quidem
					delectus quod ratione, quos soluta repellat non sapiente temporibus minus odit nam at modi nesciunt
					illo voluptas voluptatem.
				</p>
				<p>
					Lorem, ipsum dolor sit amet consectetur adipisicing elit. Minus, perspiciatis placeat. Quidem
					delectus quod ratione, quos soluta repellat non sapiente temporibus minus odit nam at modi nesciunt
					illo voluptas voluptatem.
				</p>
				<p>
					Lorem, ipsum dolor sit amet consectetur adipisicing elit. Minus, perspiciatis placeat. Quidem
					delectus quod ratione, quos soluta repellat non sapiente temporibus minus odit nam at modi nesciunt
					illo voluptas voluptatem.
				</p>
				<p>
					Lorem, ipsum dolor sit amet consectetur adipisicing elit. Minus, perspiciatis placeat. Quidem
					delectus quod ratione, quos soluta repellat non sapiente temporibus minus odit nam at modi nesciunt
					illo voluptas voluptatem.
				</p>
				<p>
					Lorem, ipsum dolor sit amet consectetur adipisicing elit. Minus, perspiciatis placeat. Quidem
					delectus quod ratione, quos soluta repellat non sapiente temporibus minus odit nam at modi nesciunt
					illo voluptas voluptatem.
				</p>
				<p>
					Lorem, ipsum dolor sit amet consectetur adipisicing elit. Minus, perspiciatis placeat. Quidem
					delectus quod ratione, quos soluta repellat non sapiente temporibus minus odit nam at modi nesciunt
					illo voluptas voluptatem.
				</p>
				<p>
					Lorem, ipsum dolor sit amet consectetur adipisicing elit. Minus, perspiciatis placeat. Quidem
					delectus quod ratione, quos soluta repellat non sapiente temporibus minus odit nam at modi nesciunt
					illo voluptas voluptatem.
				</p>
				<p>
					Lorem, ipsum dolor sit amet consectetur adipisicing elit. Minus, perspiciatis placeat. Quidem
					delectus quod ratione, quos soluta repellat non sapiente temporibus minus odit nam at modi nesciunt
					illo voluptas voluptatem.
				</p>
				<p>
					Lorem, ipsum dolor sit amet consectetur adipisicing elit. Minus, perspiciatis placeat. Quidem
					delectus quod ratione, quos soluta repellat non sapiente temporibus minus odit nam at modi nesciunt
					illo voluptas voluptatem.
				</p>
				<p>
					Lorem, ipsum dolor sit amet consectetur adipisicing elit. Minus, perspiciatis placeat. Quidem
					delectus quod ratione, quos soluta repellat non sapiente temporibus minus odit nam at modi nesciunt
					illo voluptas voluptatem.
				</p>
				<p>
					Lorem, ipsum dolor sit amet consectetur adipisicing elit. Minus, perspiciatis placeat. Quidem
					delectus quod ratione, quos soluta repellat non sapiente temporibus minus odit nam at modi nesciunt
					illo voluptas voluptatem.
				</p>
				<p>
					Lorem, ipsum dolor sit amet consectetur adipisicing elit. Minus, perspiciatis placeat. Quidem
					delectus quod ratione, quos soluta repellat non sapiente temporibus minus odit nam at modi nesciunt
					illo voluptas voluptatem.
				</p>
				<p>
					Lorem, ipsum dolor sit amet consectetur adipisicing elit. Minus, perspiciatis placeat. Quidem
					delectus quod ratione, quos soluta repellat non sapiente temporibus minus odit nam at modi nesciunt
					illo voluptas voluptatem.
				</p>
			</div>
		</Shell>
	);
}
