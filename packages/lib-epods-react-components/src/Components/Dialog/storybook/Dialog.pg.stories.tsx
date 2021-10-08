import React, { useState } from 'react';
import { DocDialog as Dialog, IPropTypes } from './DialogDoc';
import '@epo/css-framework/lib/index.min.css';
import { Button } from '../../Button';
import { DialogFooter } from '../';
import { Link } from '../../Link';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
export default {
	title: 'Drupal/Overlays/Dialog',
	component: Dialog,
	argTypes: {
		header: {
			table: { category: 'Content' },
			defaultValue: 'Lorem ipsum dolor sit amet',
			control: { type: 'text' },
		},
		icon: { table: { category: 'Content' }, defaultValue: 'chat_bubble' },
		headerEllipsis: { table: { category: 'Content' } },
		hideHeader: { table: { category: 'Content' } },
		kind: { table: { category: 'Content' } },
		children: { table: { disable: true } },
		closeable: { table: { category: 'Content' } },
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
					<style>
						{playgroundStyles}
					</style>
					{/* <Title />
			<Subtitle />
			<Description /> */}
					<Primary />
					<ArgsTable story={PRIMARY_STORY} />
					{/* <Stories /> */}
				</div>
			),
		},
	},
};

export const PlaygroundLite = ({ header = 'Lorem ipsum dolor sit amet', icon = 'chat_bubble', ...args }: IPropTypes) => {
	const [isOpen, setIsOpen] = useState(false);
	const [detail, showDetail] = useState(false);
	return (
		<div className="p-m" style={{ height: '25rem' }}>
			<Button onClick={() => setIsOpen(true)}>Open dialog</Button>
			<Dialog {...args} icon={icon} header={header} isOpen={isOpen} onClose={() => setIsOpen(false)}>
				<p className="font-weight-normal">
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
					<Button onClick={() => showDetail(!detail)} theme="tertiary" className="mr-auto">
						{detail ? 'Hide' : 'More'} info...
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
