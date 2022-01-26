import React, { useState } from 'react';
import { Dialog, IPropTypes } from './DialogDoc';
import { Button } from '../../Button';
import { DialogFooter } from '../';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';

export default {
	title: 'Drupal/Overlays/Dialog',
	component: Dialog,
	argTypes: {
		header: {
			table: { category: 'Content' },
			defaultValue: 'Dialog title',
			control: { type: 'text' },
		},
		icon: { table: { category: 'Content' }, defaultValue: 'chat_bubble' },
		headerEllipsis: { table: { category: 'Content' } },
		hideHeader: { table: { category: 'Content' } },
		kind: { table: { category: 'Content' } },
		children: { table: { disable: true } },
		closeable: { table: { category: 'Content' } },
		size: { table: { category: 'Content' }, control: { type: 'select' }, defaultValue: "default", options: ['mini', 'compact', 'defaul', 'large'],  },
		layout: { table: { category: 'Content' }, control: { type: 'select' }, defaultValue: "default", options: ['default', 'full', 'auto'], },
		isOpen: { table: { disable: true } },
		mountNode: { table: { disable: true } },
		animate: { table: { disable: true } },
		autofocus: { table: { disable: true } },
		focusLock: { table: { disable: true } },
		onClose: { table: { disable: true } },
		role: { table: { disable: true } },
		unstable_ModalBackdropScroll: { table: { disable: true } },
		// -----------------------------------
		id: { table: { disable: true } },
		ref: { table: { disable: true } },
		className: { table: { disable: true } },
		'root-ref': { table: { disable: true } },
		'root-role': { table: { disable: true } },
		'root-tabindex': { table: { disable: true } },
		'root-props': { table: { disable: true } },
		name: { table: { disable: true } },
		tabIndex: { table: { disable: true } },
		'input-props': { table: { disable: true } },
	},
	parameters: {
		docs: {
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

export const PlaygroundLite = ({ header = 'Dialog title', ...args }: IPropTypes) => {
	const [isOpen, setIsOpen] = useState(false);
	return (
		<div className="p-m" style={{ height: '250px' }}>
			<Button onClick={() => setIsOpen(true)}>Open dialog</Button>
			<Dialog {...args} header={header} isOpen={isOpen} onClose={() => setIsOpen(false)}>
				<PlaceholderComponent />
				<DialogFooter>
					<Button theme="tertiary" className="mr-auto">
						More info...
					</Button>
					<Button onClick={() => setIsOpen(false)} theme="secondary" className="mr-s">
						Cancel
					</Button>
					<Button onClick={() => setIsOpen(false)}>Accept</Button>
				</DialogFooter>
			</Dialog>
		</div>
	);
};
