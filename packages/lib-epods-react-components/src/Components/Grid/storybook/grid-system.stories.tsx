import React from 'react';
import { storiesOf } from '@storybook/react';

import { State, Store } from '@sambego/storybook-state';
import { engine } from '../../../../.storybook/StyletronEngine';
import { Button } from '../../Button';
import { Panel as EpoPanel } from '../../Panel';
import { Input as EpoTextField } from '../../Input';
import { SideBar as EpoSidebar } from '../../SideBar';
import { Textarea } from '../../Textarea';
import { FormControl } from '../../Form-control';
import { Dropdown as EpoDropdown } from '../../Dropdown';
import { action } from '@storybook/addon-actions';
import { Card as EpoCard } from '../../Card';
import { Icon } from '../../Icon';
// import ToggleExample from '../../Examples/ToggleExample';

export default {
	title: 'Grid',
};

const value: any[] = [];

const store = new Store({
	value: '',
});

const textareaHandler = (e: any) => {
	store.set({ value: e.target.value });
};

const content = [
	{
		name: 'search',
		label: 'Dosier search',
		icon: 'search',
		tooltip: 'Dosier search',
		url: 'javascript:void(0)',
		action: () => alert('Dosier Search'),
	},
	{
		name: 'events',
		label: 'Events',
		icon: 'assessment',
		tooltip: 'Events',
		url: 'javascript:void(0)',
		action: () => alert('Events'),
	},
	{
		name: 'warnings',
		label: 'Warnings',
		icon: 'warning',
		tooltip: 'Warnings',
		url: 'javascript:void(0)',
		action: () => alert('Warnings'),
	},
	{
		name: 'folder',
		label: 'Folder',
		icon: 'folder',
		tooltip: 'Folder',
		url: 'javascript:void(0)',
		action: () => alert('Folder'),
	},
	{
		name: 'menu',
		label: 'Menu',
		icon: 'menu',
		tooltip: 'Menu',
		url: 'javascript:void(0)',
		action: () => alert('Menu'),
	},
	{ name: 'usb', label: 'Usb', icon: 'usb', tooltip: 'Usb', url: 'javascript:void(0)', action: () => alert('Usb') },
	{ name: 'nfc', label: 'Nfc', icon: 'nfc', tooltip: 'Nfc', url: 'javascript:void(0)', action: () => alert('Nfc') },
	{
		name: 'cloud',
		label: 'Cloud',
		icon: 'cloud',
		tooltip: 'Cloud',
		url: 'javascript:void(0)',
		action: () => alert('Cloud'),
	},
	{
		name: 'battery',
		label: 'Battery',
		icon: 'battery_full',
		tooltip: 'Battery',
		url: 'javascript:void(0)',
		action: () => alert('Battery'),
	},
];

storiesOf('CSS-Framework/Grid', module).add('Grid System', () => (
	<>
		<div className="epo-grid-fluid">
			<div className="epo-row">
				<div className="col-md-3">
					<EpoSidebar items={content} isExpanded collapseButton scrollable></EpoSidebar>
				</div>
				<div className="epo-col">
					<div className="epo-row">
						<div className="col-xs-12 col-md-6">
							<EpoPanel title="Title">Panel content</EpoPanel>

							<FormControl label="Input label" caption="Caption">
								<EpoTextField allowed={true} placeholder="Placeholder" iconAfter="search" />
							</FormControl>
						</div>

						<div className="col-xs-12 col-md-6">
							<State store={store}>
								{(state: any) => {
									return (
										<>
											<Textarea
												allowed
												displayMode={1}
												denied={<Icon icon="warning" />}
												value={state.value}
												onChange={textareaHandler}
												placeholder="Controlled Input"
											/>
											<p>Value: {state.value}</p>
										</>
									);
								}}
							</State>
							{/* <ToggleExample checkmarkType="toggle" type="yesno" text="Toggle" /> */}
						</div>

						<div className="col-xs-12 col-md-6 col-lg-4">
							<EpoCard
								title={'Card title'}
								action={'Action button'}
								allowed={true}
								displayMode={0}
								denied={<Icon icon="warning" />}
								image={
									'https://ep01.epimg.net/elpais/imagenes/2018/07/04/del_tirador_a_la_ciudad/1530715150_017089_1530715369_noticia_normal.jpg'
								}
								icon={'menu'}
							>
								<p>
									Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare faucibus ex, non
									facilisis nisl
								</p>
							</EpoCard>
						</div>
						<div className="col-xs-12 col-md-6 col-lg-4">
							<EpoCard
								title={'Card title'}
								action={'Action button'}
								allowed={true}
								displayMode={0}
								denied={<Icon icon="warning" />}
								image={
									'https://ep01.epimg.net/elpais/imagenes/2018/07/04/del_tirador_a_la_ciudad/1530715150_017089_1530715369_noticia_normal.jpg'
								}
								icon={'menu'}
							>
								<p>
									Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare faucibus ex, non
									facilisis nisl
								</p>
							</EpoCard>
						</div>
						<div className="col-xs-12 col-md-6 col-lg-4">
							<EpoCard
								title={'Card title'}
								action={'Action button'}
								allowed={true}
								displayMode={0}
								denied={<Icon icon="warning" />}
								image={
									'https://ep01.epimg.net/elpais/imagenes/2018/07/04/del_tirador_a_la_ciudad/1530715150_017089_1530715369_noticia_normal.jpg'
								}
								icon={'menu'}
							>
								<p>
									Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare faucibus ex, non
									facilisis nisl
								</p>
							</EpoCard>
						</div>
						<div className="col-xs-12 col-md-6 col-lg-4">
							<FormControl label={() => 'label'}>
								<EpoDropdown
									options={[
										{ label: 'BAliceBlue', id: '#F0F8FF', disabled: true },
										{ label: 'AntiqueWhite', id: '#FAEBD7' },
										{ label: 'Aqua', id: '#00FFFF' },
										{ label: 'Aquamarine', id: '#7FFFD4' },
										{ label: 'Azure', id: '#F0FFFF' },
										{ label: 'Beige', id: '#F5F5DC' },
									]}
									value={value}
									onChange={action('dropdown-onChange')}
									onInputChange={action('dropdown-onInputChange')}
									onOpen={action('dropdown-onOpen')}
									onClose={action('dropdown-onClose')}
									labelKey="label"
									valueKey="id"
									searchable={false}
									clearable={false}
								/>
							</FormControl>
						</div>
						<div className="col-xs-12 col-md-6 col-lg-4">
							<FormControl label="Input label" caption="Caption">
								<EpoTextField allowed={true} placeholder="Placeholder" iconAfter="search" />
							</FormControl>
						</div>
					</div>
					<div className="epo-row">
						<div className="col-xs-12 col-md-6">
							<Button theme="secondary">Primary</Button>
						</div>
						<div className="col-xs-12 col-md-6">
							<Button>Secondary</Button>
						</div>
					</div>
				</div>
			</div>
		</div>
	</>
));
