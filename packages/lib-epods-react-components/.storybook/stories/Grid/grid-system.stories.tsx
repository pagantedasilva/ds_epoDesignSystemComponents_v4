import React from 'react';
// import { storiesOf } from '@storybook/react';
// import { Provider as StyletronProvider } from 'styletron-react';
// import { State, Store } from '@sambego/storybook-state';

// import { Button } from 'components/button/index';
// import { EpoPanel } from 'components/accordion/viewPanel';
// import { Dropdown as EpoDropdown } from 'components/index';
// import { Input as EpoTextField } from 'components/index';
// import { SideBar as EpoSidebar } from 'components/index';

// import { Textarea, FormControl } from 'components/index';
// import { text, boolean, number } from '@storybook/addon-knobs';
// import { action } from '@storybook/addon-actions';
// import { EpoCard } from 'components/card/index';
// import { Icon } from 'components/icon/index';
// import {Toggle as ToggleExample} from 'components/index';

// export default {
// 	title: 'Grid',
// };

// const value: any[] = [];

// const store = new Store({
// 	value: '',
// });

// const textareaHandler = (e: any) => {
// 	store.set({ value: e.target.value });
// };

// const content = [
// 	{
// 		name: 'search',
// 		label: 'Dosier search',
// 		icon: 'search',
// 		tooltip: 'Dosier search',
// 		URL: '#',
// 		action: () => alert('Dosier Search'),
// 	},
// 	{
// 		name: 'events',
// 		label: 'Events',
// 		icon: 'assessment',
// 		tooltip: 'Events',
// 		URL: '#',
// 		action: () => alert('Events'),
// 	},
// 	{
// 		name: 'warnings',
// 		label: 'Warnings',
// 		icon: 'warning',
// 		tooltip: 'Warnings',
// 		URL: '#',
// 		action: () => alert('Warnings'),
// 	},
// 	{ name: 'folder', label: 'Folder', icon: 'folder', tooltip: 'Folder', URL: '#', action: () => alert('Folder') },
// 	{ name: 'menu', label: 'Menu', icon: 'menu', tooltip: 'Menu', URL: '#', action: () => alert('Menu') },
// 	{ name: 'usb', label: 'Usb', icon: 'usb', tooltip: 'Usb', URL: '#', action: () => alert('Usb') },
// 	{ name: 'nfc', label: 'Nfc', icon: 'nfc', tooltip: 'Nfc', URL: '#', action: () => alert('Nfc') },
// 	{ name: 'cloud', label: 'Cloud', icon: 'cloud', tooltip: 'Cloud', URL: '#', action: () => alert('Cloud') },
// 	{
// 		name: 'battery',
// 		label: 'Battery',
// 		icon: 'battery_full',
// 		tooltip: 'Battery',
// 		URL: '#',
// 		action: () => alert('Battery'),
// 	},
// ];

// storiesOf('Grid', module).add('Grid System', () => (
// 	<StyletronProvider value={engine}>
// 		<div className="epo-grid-fluid">
// 			<div className="epo-row">
// 				<div className="col-md-3">
// 					<EpoSidebar items={content} isExpanded collapseButton scrollable></EpoSidebar>
// 				</div>
// 				<div className="epo-col">
// 					<div className="epo-row">
// 						<div className="col-xs-12 col-md-6">
// 							<EpoPanel title="Title">Panel content</EpoPanel>

// 							<FormControl label="Input label" caption="Caption">
// 								<EpoTextField allowed={true} placeholder="Placeholder" iconAfter="search" />
// 							</FormControl>
// 						</div>

// 						<div className="col-xs-12 col-md-6">
// 							<State store={store}>
// 								{(state: any) => {
// 									return (
// 										<>
// 											<Textarea
// 												allowed
// 												displayMode={1}
// 												denied={<Icon icon="warning" />}
// 												value={state.value}
// 												onChange={textareaHandler}
// 												placeholder="Controlled Input"
// 											/>
// 											<p>Value: {state.value}</p>
// 										</>
// 									);
// 								}}
// 							</State>
// 							<ToggleExample checkmarkType="toggle" type="yesno" text="Toggle" />
// 						</div>

// 						<div className="col-xs-12 col-md-6 col-lg-4">
// 							<EpoCard
// 								title={text('title', 'Card title')}
// 								action={text('action', 'Action button')}
// 								allowed={boolean('allowed', true)}
// 								displayMode={number('mode', 0)}
// 								denied={<Icon icon="warning" />}
// 								image={text(
// 									'img',
// 									'https://ep01.epimg.net/elpais/imagenes/2018/07/04/del_tirador_a_la_ciudad/1530715150_017089_1530715369_noticia_normal.jpg',
// 								)}
// 								icon={text('icon', 'menu')}
// 							>
// 								<p>
// 									{text(
// 										'content',
// 										'Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare faucibus ex, non facilisis nisl',
// 									)}
// 								</p>
// 							</EpoCard>
// 						</div>
// 						<div className="col-xs-12 col-md-6 col-lg-4">
// 							<EpoCard
// 								title={text('title', 'Card title')}
// 								action={text('action', 'Action button')}
// 								allowed={boolean('allowed', true)}
// 								displayMode={number('mode', 0)}
// 								denied={<Icon icon="warning" />}
// 								image={text(
// 									'img',
// 									'https://ep01.epimg.net/elpais/imagenes/2018/07/04/del_tirador_a_la_ciudad/1530715150_017089_1530715369_noticia_normal.jpg',
// 								)}
// 								icon={text('icon', 'menu')}
// 							>
// 								<p>
// 									{text(
// 										'content',
// 										'Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare faucibus ex, non facilisis nisl',
// 									)}
// 								</p>
// 							</EpoCard>
// 						</div>
// 						<div className="col-xs-12 col-md-6 col-lg-4">
// 							<EpoCard
// 								title={text('title', 'Card title')}
// 								action={text('action', 'Action button')}
// 								allowed={boolean('allowed', true)}
// 								displayMode={number('mode', 0)}
// 								denied={<Icon icon="warning" />}
// 								image={text(
// 									'img',
// 									'https://ep01.epimg.net/elpais/imagenes/2018/07/04/del_tirador_a_la_ciudad/1530715150_017089_1530715369_noticia_normal.jpg',
// 								)}
// 								icon={text('icon', 'menu')}
// 							>
// 								<p>
// 									{text(
// 										'content',
// 										'Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare faucibus ex, non facilisis nisl',
// 									)}
// 								</p>
// 							</EpoCard>
// 						</div>
// 						<div className="col-xs-12 col-md-6 col-lg-4">
// 							<FormControl label={() => 'label'}>
// 								<EpoDropdown
// 									options={[
// 										{ label: 'BAliceBlue', id: '#F0F8FF', disabled: true },
// 										{ label: 'AntiqueWhite', id: '#FAEBD7' },
// 										{ label: 'Aqua', id: '#00FFFF' },
// 										{ label: 'Aquamarine', id: '#7FFFD4' },
// 										{ label: 'Azure', id: '#F0FFFF' },
// 										{ label: 'Beige', id: '#F5F5DC' },
// 									]}
// 									value={value}
// 									onChange={action('dropdown-onChange')}
// 									onInputChange={action('dropdown-onInputChange')}
// 									onOpen={action('dropdown-onOpen')}
// 									onClose={action('dropdown-onClose')}
// 									labelKey="label"
// 									valueKey="id"
// 									searchable={false}
// 									clearable={false}
// 								/>
// 							</FormControl>
// 						</div>
// 						<div className="col-xs-12 col-md-6 col-lg-4">
// 							<FormControl label="Input label" caption="Caption">
// 								<EpoTextField allowed={true} placeholder="Placeholder" iconAfter="search" />
// 							</FormControl>
// 						</div>
// 					</div>
// 					<div className="epo-row">
// 						<div className="col-xs-12 col-md-6">
// 							<Button theme="secondary">Primary</Button>
// 						</div>
// 						<div className="col-xs-12 col-md-6">
// 							<Button>Secondary</Button>
// 						</div>
// 					</div>
// 				</div>
// 			</div>
// 		</div>
// 	</StyletronProvider>
// ));
