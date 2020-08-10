import React from 'react';
import '@epo/css-framework-alpha/lib/index.min.css';
import { Button, Panel as EpoPanel, Input as EpoTextField, SideBar as EpoSidebar, EpoCard, Icon, Textarea, FormControl, EpoDropdown } from '@epo/epods-react-components-alpha';

const Main: React.FC = () => {
	const [value, setValue] = React.useState([]);
	
	const textareaHandler = (e: any) => {
		setValue(e.target.value);
	};
	
	const content = [
		{
			name: 'search',
			label: 'Dosier search',
			icon: 'search',
			tooltip: 'Dosier search',
			URL: '#',
			action: () => alert('Dosier Search'),
		},
		{
			name: 'events',
			label: 'Events',
			icon: 'assessment',
			tooltip: 'Events',
			URL: '#',
			action: () => alert('Events'),
		},
		{
			name: 'warnings',
			label: 'Warnings',
			icon: 'warning',
			tooltip: 'Warnings',
			URL: '#',
			action: () => alert('Warnings'),
		},
		{ name: 'folder', label: 'Folder', icon: 'folder', tooltip: 'Folder', URL: '#', action: () => alert('Folder') },
		{ name: 'menu', label: 'Menu', icon: 'menu', tooltip: 'Menu', URL: '#', action: () => alert('Menu') },
		{ name: 'usb', label: 'Usb', icon: 'usb', tooltip: 'Usb', URL: '#', action: () => alert('Usb') },
		{ name: 'nfc', label: 'Nfc', icon: 'nfc', tooltip: 'Nfc', URL: '#', action: () => alert('Nfc') },
		{ name: 'cloud', label: 'Cloud', icon: 'cloud', tooltip: 'Cloud', URL: '#', action: () => alert('Cloud') },
		{
			name: 'battery',
			label: 'Battery',
			icon: 'battery_full',
			tooltip: 'Battery',
			URL: '#',
			action: () => alert('Battery'),
		},
	];

	return (
		<div className="epo-flex" style={{height: '100%'}}>
					<div className="">	
						<EpoSidebar items={content} isExpanded collapseButton scrollable></EpoSidebar>
					</div>
					<div className="epo-col" style={{overflowY: 'auto'}}>		
						<div className="epo-grid-flow">
							<div className="epo-row space-inset-m">
								<div className="col-xs-12 col-md-6">
									<EpoPanel title="Title">Panel content</EpoPanel>

									<FormControl label="Input label" caption="Caption">
										<EpoTextField allowed={true} placeholder="Placeholder" iconAfter="search" />
									</FormControl>
								</div>

								<div className="col-xs-12 col-md-6">
									<Textarea
										allowed
										displayMode={1}
										denied={<Icon icon="warning" />}
										value={value}
										onChange={textareaHandler}
										placeholder="Controlled Input"
									/>
									<p>Value: {value}</p>
									{/* <ToggleExample checkmarkType="toggle" type="yesno" text="Toggle" /> */}
								</div>

								<div className="col-xs-12 col-md-6 col-lg-4">
									<EpoCard
										title={'Card title'}
										action={'Action button'}
										image={'https://ep01.epimg.net/elpais/imagenes/2018/07/04/del_tirador_a_la_ciudad/1530715150_017089_1530715369_noticia_normal.jpg'}
										icon={'menu'}
									>
										<p>
											Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare faucibus ex, non facilisis nisl
										</p>
									</EpoCard>
								</div>
								<div className="col-xs-12 col-md-6 col-lg-4">
									<EpoCard
										title={'Card title'}
										action={'Action button'}
										image={'https://ep01.epimg.net/elpais/imagenes/2018/07/04/del_tirador_a_la_ciudad/1530715150_017089_1530715369_noticia_normal.jpg'}
										icon={'menu'}
									>
										<p>
											Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare faucibus ex, non facilisis nisl
										</p>
									</EpoCard>
								</div>
								<div className="col-xs-12 col-md-6 col-lg-4">
									<EpoCard
										title={'Card title'}
										action={'Action button'}
										image={'https://ep01.epimg.net/elpais/imagenes/2018/07/04/del_tirador_a_la_ciudad/1530715150_017089_1530715369_noticia_normal.jpg'}
										icon={'menu'}
									>
										<p>
											Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare faucibus ex, non facilisis nisl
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
	);
};

export default Main;
