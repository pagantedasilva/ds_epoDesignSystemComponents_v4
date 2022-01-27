import React, { useState } from 'react';
import { Dialog as DialogDoc, IPropTypes } from './DialogDoc';
import { Dialog as BaseDialog, ModalBody, ModalHeader } from '../base';

import { Button } from '../../Button';
import { DialogFooter } from '../';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Link } from '../../Link';
import { Badge } from '../../Badge';
import { Textarea } from '../../Textarea';
import { Dialog } from '../';
import { useStyletron } from '../../../Themes';
import { FormControl } from '../../Form-control';
import { Dropdown } from '../../Dropdown';
import { Value } from '../../Dropdown/types';
import { Input } from '../../Input';

export default {
	title: 'Overlays/Dialog',
	component: DialogDoc,
	argTypes: {
		header: { table: { category: 'Content' }, control: { type: 'text' } },
		icon: { table: { category: 'Content' } },
		headerEllipsis: { table: { category: 'Content' } },
		hideHeader: { table: { category: 'Content' } },
		kind: { table: { category: 'Content' } },
		children: { table: { category: 'Content' } },
		closeable: { table: { category: 'Content' } },
		isOpen: { table: { category: 'Control' } },
		mountNode: { table: { category: 'Control' } },
		animate: { table: { category: 'Control' } },
		autofocus: { table: { category: 'Control' } },
		focusLock: { table: { category: 'Control' } },
		onClose: { table: { category: 'Event' } },
		role: { table: { category: 'Control' } },
		unstable_ModalBackdropScroll: { table: { category: 'Content' } },
		id: { table: { category: 'Root item properties' } },
		...getStorybookBaseTableConfig,
	},
	parameters: {
		docs: {
			source: {
				// type: 'code' // It shows all code of story not only the button definition
			},
			description: {
				component: '',
			},
		},
	},
};

export const Info = ({ header = 'Lorem ipsum dolor sit amet', ...args }: IPropTypes) => {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<>
			<Button onClick={() => setIsOpen(true)}>Open dialog</Button>
			<DialogDoc
				icon="chat"
				kind="neutral"
				header={header}
				isOpen={isOpen}
				onClose={() => setIsOpen(false)}
				{...args}
			>
				<p>
					Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare faucibus ex, non facilisis nisl.
					Maecenas aliquet mauris ut tempus.
				</p>
			</DialogDoc>
		</>
	);
};

export const Footer = ({ header = 'Lorem ipsum dolor sit amet', ...args }: IPropTypes) => {
	const [isOpen, setIsOpen] = useState(false);
	const [detail, showDetail] = useState(false);
	return (
		<>
			<Button onClick={() => setIsOpen(true)}>Open dialog</Button>
			<DialogDoc icon="home" kind="positive" header={header} isOpen={isOpen} onClose={() => setIsOpen(false)}>
				<p>
					Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare faucibus ex, non facilisis nisl.
					Maecenas aliquet mauris ut tempus.
				</p>
				<div className={detail ? 'd-block' : 'd-none'}>
					<p style={{ backgroundColor: 'var(--epods--color-bluegrey-50)' }} className="p-s bt-1">
						Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare faucibus ex, non facilisis
						nisl. Maecenas aliquet mauris ut tempus.
					</p>
				</div>
				<DialogFooter>
					<Button onClick={() => setIsOpen(false)} theme="tertiary" className="mr-s">
						Button
					</Button>
					<Link as="button" onClick={() => showDetail(!detail)} className="mr-auto">
						{detail ? 'Hide' : 'More'} info...
					</Link>
					<Button onClick={() => setIsOpen(false)} theme="secondary" className="mr-s ml-auto">
						Cancel
					</Button>
					<Button onClick={() => setIsOpen(false)}>Accept</Button>
				</DialogFooter>
			</DialogDoc>
		</>
	);
};

export const CustomHeader = ({ header, ...args }: IPropTypes) => {
	const [isOpen, setIsOpen] = useState(false);
	const customHeader = () => {
		return (
			<div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
				<div>Custom header component</div>
				<div>
					<Badge theme="red">314</Badge>
				</div>
			</div>
		);
	};
	return (
		<>
			<Button onClick={() => setIsOpen(true)}>Open dialog</Button>
			<DialogDoc
				icon="warning"
				kind="warning"
				header={customHeader()}
				isOpen={isOpen}
				onClose={() => setIsOpen(false)}
			>
				<p>
					Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare faucibus ex, non facilisis nisl.
					Maecenas aliquet mauris ut tempus.
				</p>
				<DialogFooter>
					<Button onClick={() => setIsOpen(false)} theme="secondary" className="mr-s">
						Cancel
					</Button>
					<Button onClick={() => setIsOpen(false)}>Accept</Button>
				</DialogFooter>
			</DialogDoc>
		</>
	);
};

export const Sizes = ({ header = 'Lorem ipsum dolor sit amet', ...args }: IPropTypes) => {
	const [isOpen, setIsOpen] = useState(true);
	return (
		<>
			<Button onClick={() => setIsOpen(true)}>Open dialog</Button>
			<Dialog
				icon="chat"
				kind="neutral"
				isOpen={isOpen}
				onClose={() => setIsOpen(false)}
				header="Lorem ipsum dolor sit amet"
				size="compact"
				{...args}
			>
				{/* <ModalHeader>Lorem ipsum dolor sit amet</ModalHeader> */}
				<p>
					Lorem ipsum dolor sit amet, consectetur adipiscing elit. Consequat nisi nunc turpis dictumst
					aliquet. Dignissim tortor nam duis cursus. Mauris vitae, enim aliquam arcu tempor diam enim sit.
					Accumsan, cursus in maecenas sit convallis.
				</p>
				<DialogFooter>
					<Button onClick={() => setIsOpen(false)} theme="secondary" className="mr-s" size="compact">
						Cancel
					</Button>
					<Button onClick={() => setIsOpen(false)} size="compact">
						Accept
					</Button>
				</DialogFooter>
			</Dialog>
		</>
	);
};

const AvoidRerenderingModalBody = ({ onSave }) => {
	const options = [
		{ label: 'AntiqueWhite', id: '#FAEBD7' },
		{ label: 'Aqua', id: '#00FFFF' },
		{ label: 'Aquamarine', id: '#7FFFD4' },
		{ label: 'Azure', id: '#F0FFFF' },
		{ label: 'Beige', id: '#F5F5DC' },
	];

	const [value, setValue] = React.useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);

	return (
		<Dropdown
			id="epo-dropdown-97586"
			value={value}
			onChange={params => {
				setValue(params.value);
				onSave(params.value);
			}}
			options={options}
			className="mt-m mb-m"
		/>
	);
};

export const HowToAvoidDialogRerendering = ({ header = 'Lorem ipsum dolor sit amet', ...args }: IPropTypes) => {
	const [isOpen, setIsOpen] = useState(true);

	const onSave = data => {
		console.log('Saved data', data);
	};

	const onClose = () => setIsOpen(false);

	return (
		<>
			<Button onClick={() => setIsOpen(true)}>Open the dialog</Button>
			<Dialog
				icon="chat"
				kind="neutral"
				header={header}
				isOpen={isOpen}
				onClose={() => setIsOpen(false)}
				{...args}
			>
				<p>
					Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare faucibus ex, non facilisis nisl.
					Maecenas aliquet mauris ut tempus.
				</p>
				<AvoidRerenderingModalBody
					onSave={data => {
						console.log('CustomDialog, data is => ', data);
						onSave(data);
					}}
				/>
				<Button
					onClick={() => {
						onClose();
					}}
				>
					Save data and close the dialog
				</Button>
			</Dialog>
		</>
	);
};

export const RefOverrides = () => {
	const [isOpen, setIsOpen] = useState(false);
	const myRef = React.createRef();
	const [value, setValue] = React.useState('');
	const [dvalue, setDValue] = React.useState([new Date()]);

	const myOnChange = ({ date }: any) => {
		setDValue(Array.isArray(date) ? date : [date]);
	};
	const [css] = useStyletron();

	const f = function(k: any, v: any) {
		return k && v && typeof v !== 'number' ? '' + v : v;
	};

	return (
		<div>
			<div
				style={{
					width: '600px',
					padding: '16px',
				}}
			>
				<Dialog
					icon="warning"
					kind="warning"
					header={'Header'}
					isOpen={isOpen}
					onClose={() => setIsOpen(false)}
					ref={myRef}
					overrides={{
						Dialog: {
							style: {
								borderLeftWidth: '16px',
							},
						},
					}}
					onChange={myOnChange}
				/>
			</div>
			<div className="m-xl p-l border rounded">
				<Button
					className="mb-l"
					onClick={() => {
						setIsOpen(true);
						setValue('Check console log \n -------------------------\n\n ' + JSON.stringify(myRef, f, 4));
						console.log('myRef :: ', myRef);
					}}
				>
					Press to get the REF
				</Button>
				<FormControl label="Ref result">
					<Textarea
						id="ref"
						readOnly
						value={value}
						className={`mb-l ${css({ minHeight: '200px' })}`}
					></Textarea>
				</FormControl>
				<FormControl label="Override">
					<Textarea
						id="override"
						readOnly
						className={css({ minHeight: '300px' })}
						value={JSON.stringify(
							{
								Dialog: {
									style: {
										borderLeftWidth: '16px',
									},
								},
							},
							null,
							4,
						)}
					></Textarea>
				</FormControl>
			</div>
		</div>
	);
};

// TODO review size props for base component
export const BaseComponent = ({ header = 'Lorem ipsum dolor sit amet', size, layout, ...args }: IPropTypes) => {
	const [isOpen, setIsOpen] = useState(false);
	return (
		<>
			<Button onClick={() => setIsOpen(true)}>Open dialog</Button>
			<BaseDialog
				icon="chat"
				kind="neutral"
				isOpen={isOpen}
				onClose={() => setIsOpen(false)}
				size={layout}
				{...args}
			>
				<ModalHeader>Title</ModalHeader>
				<ModalBody>
					Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare faucibus ex, non facilisis nisl.
					Maecenas aliquet mauris ut tempuss.
				</ModalBody>
			</BaseDialog>
		</>
	);
};
