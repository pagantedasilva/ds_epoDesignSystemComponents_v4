import React, { useState } from 'react';
import { DocDialog as Dialog, IPropTypes } from './DialogDoc';
import '@epo/css-framework-alpha/lib/index.min.css';
import { Button } from '../../Button';
import { DialogFooter } from '../';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Link } from '../../Link';
import { Badge } from '../../Badge';

export default {
	title: 'Overlays/Dialog',
	component: Dialog,
	argTypes: {
		header: { table: { category: 'Content' } },
		icon: { table: { category: 'Content' } },
		headerEllipsis: { table: { category: 'Content' } },
		kind: { table: { category: 'Content' } },
		children: { table: { category: 'Content' } },
		closeable: { table: { category: 'Content' } },
		size: { table: { category: 'Content' } },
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
	const [isOpen, setIsOpen] = useState(true);
	return (
		<>
			<Button onClick={() => setIsOpen(true)}>Open dialog</Button>
			<Dialog icon="chat" kind="neutral" header={header} isOpen={isOpen} onClose={() => setIsOpen(false)}>
				<p>
					Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare faucibus ex, non facilisis nisl.
					Maecenas aliquet mauris ut tempus.
				</p>
			</Dialog>
		</>
	);
};

export const Footer = ({ header = 'Lorem ipsum dolor sit amet', ...args }: IPropTypes) => {
	const [isOpen, setIsOpen] = useState(true);
	const [detail, showDetail] = useState(false);
	return (
		<>
			<Button onClick={() => setIsOpen(true)}>Open dialog</Button>
			<Dialog icon="home" kind="positive" header={header} isOpen={isOpen} onClose={() => setIsOpen(false)}>
				<p>
					Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare faucibus ex, non facilisis nisl.
					Maecenas aliquet mauris ut tempus.
				</p>
				<div className={detail ? 'd-block' : 'd-none'}>
					<p style={{ background: 'var(--epods--color-bluegrey-50)' }} className="p-s bt-1">
						Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare faucibus ex, non facilisis
						nisl. Maecenas aliquet mauris ut tempus.
					</p>
				</div>
				<DialogFooter>
					<div>
						<Button onClick={() => setIsOpen(false)} theme="tertiary" className="mr-s">
							Button
						</Button>
						<Link as="button" onClick={() => showDetail(!detail)}>
							{detail ? 'Hide' : 'More'} info...
						</Link>
					</div>
					<div>
						<Button onClick={() => setIsOpen(false)} theme="secondary" className="mr-s">
							Cancel
						</Button>
						<Button onClick={() => setIsOpen(false)}>Accept</Button>
					</div>
				</DialogFooter>
			</Dialog>
		</>
	);
};

export const CustomHeader = ({ header, ...args }: IPropTypes) => {
	const [isOpen, setIsOpen] = useState(true);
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
			<Dialog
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
					<div></div>
					<div>
						<Button onClick={() => setIsOpen(false)} theme="secondary" className="mr-s">
							Cancel
						</Button>
						<Button onClick={() => setIsOpen(false)}>Accept</Button>
					</div>
				</DialogFooter>
			</Dialog>
		</>
	);
};
