import React, { useState } from 'react';
import { DocDialog as Dialog, IPropTypes } from './DialogDoc';
import '@epo/css-framework-alpha/lib/index.min.css';
import { Button } from '../../Button';
import { DialogFooter } from '../';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Link } from '../../Link';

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
		animate: { table: { category: 'Control' } },
		autofocus: { table: { category: 'Control' } },
		focusLock: { table: { category: 'Control' } },
		onClose: { table: { category: 'Event' } },
		role: { table: { category: 'Control' } },
		unstable_ModalBackdropScroll: { table: { category: 'Content' } },
		id: { table: { category: 'Root item properties' } },
		...getStorybookBaseTableConfig,
		'aria-attr': { table: { category: 'Root item properties' } },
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

export const Info = ({ header = 'Dialog Header Header Header Header Header Header Header', ...args }: IPropTypes) => {
	const [isOpen, setIsOpen] = useState(true);
	const customHeader = ({ ...rest }) => {
		return <div {...rest}>Custom header component</div>;
	};
	return (
		<>
			<Button onClick={() => setIsOpen(true)}>Open dialog</Button>
			<Dialog
				{...args}
				header={customHeader(args)}
				isOpen={isOpen}
				onClose={() => setIsOpen(false)}
				RootTitle="Dialog of testing"
			>
				<p>
					Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare faucibus ex, non facilisis nisl.
					Maecenas aliquet mauris ut tempus.
				</p>
				<DialogFooter>
					<div>
						<Button theme="tertiary" className="mr-s">
							Cancel
						</Button>
						<Link>More info...</Link>
					</div>
					<div>
						<Button theme="secondary" className="mr-s">
							Cancel
						</Button>
						<Button>Accept</Button>
					</div>
				</DialogFooter>
			</Dialog>
		</>
	);
};
