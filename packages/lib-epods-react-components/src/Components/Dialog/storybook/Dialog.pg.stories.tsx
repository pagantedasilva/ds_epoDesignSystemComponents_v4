import React, { useState } from 'react';
import { DocDialog as Dialog, IPropTypes } from './DialogDoc';
import '@epo/css-framework/lib/index.min.css';
import { Button } from '../../Button';
import { DialogFooter } from '../';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Link } from '../../Link';
import { Badge } from '../../Badge';
import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
export default {
	title: 'Drupal/Overlays/Dialog',
	component: Dialog,
	argTypes: {
		header: { table: { category: 'Content' }, defaultValue: 'Lorem ipsum dolor sit amet' },
		icon: { table: { category: 'Content' }, defaultValue: 'chat' },
		headerEllipsis: { table: { category: 'Content' } },
		kind: { table: { category: 'Content' } },
		children: { table: { disable: true } },
		closeable: { table: { category: 'Content' } },
		size: { table: { category: 'Content' } },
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
						{`
						.docblock-argstable-body tr[title*="Hide"] td:first-child span {
							color: #333333;
							text-transform: none;
							font-size: var(--epods--font-size-p);
							font-family: var(--epods--font-secondary-semibold);
							font-weight: 100;
							letter-spacing: 0;
						}
						
						.docblock-argstable-body tr[title*="Hide"] td {
							background: #f7f7f7 !important;
							border-bottom: 0.1rem solid #d9d9d9;
						}
						
						.docblock-argstable-body tr:not([title*="Hide"]) td:first-child span {
							font-weight: 100;
						}
						
						tbody.docblock-argstable-body {
							border-radius: 0 !important;
							box-shadow: 0 0 0 0.1rem var(--epods--color-bluegrey-100) !important;
						}
						
						.sbdocs.sbdocs-preview {
							border: 0.1rem solid var(--epods--color-bluegrey-100) !important;
							box-shadow: none;
							border-radius: 0;
						}
						
						.os-content {
							padding-left: 0.6rem !important;
							background: #f7f7f7;
							border-bottom: 0.1rem solid #d9d9d9;
						}
						
						button[title="Reset controls"] {
    border-radius: 0.4rem;
    height: 3rem;
    margin-top: -0.6rem;
    background: white;
    color: var(--epods--color-bluegrey-500);
}

thead.docblock-argstable-head tr th {
    color: #333 !important;
}

.os-content pre {
    background: #333 !important;
    margin-left: -0.6rem;
}
.os-content button {

							height: 3rem;
							width: 3rem;
							border-radius: 0;
							margin-top: 0.5rem;
							margin-left: 0;

							color: #333;
						}
						
						.sbdocs.sbdocs-preview {
							margin-top: 0;
						}
						 .sbdocs.sbdocs-content {max-width: none;width: 99.6%;} .sbdocs.sbdocs-wrapper{padding: 0}  #anchor--drupal-overlays-dialog--playground-lite     {position: relative; z-index: 100;} .docstable table tr th:not(:first-child):not(:last-child), .docstable table tr td:not(:first-child):not(:last-child) { display: none }
						`}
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

export const PlaygroundLite = ({ header = 'Lorem ipsum dolor sit amet', icon = 'chat', ...args }: IPropTypes) => {
	const [isOpen, setIsOpen] = useState(false);
	const [detail, showDetail] = useState(false);
	return (
		<div className="p-m" style={{height: '300px'}}>
			<Button onClick={() => setIsOpen(true)}>Open dialog</Button>
			<Dialog {...args} icon={icon} header={header} isOpen={isOpen} onClose={() => setIsOpen(false)}>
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
						<Link as="button" onClick={() => showDetail(!detail)}>
							{detail ? 'Hide' : 'Show'} detail
						</Link>
					</div>
					<div className="ml-auto">
						<Button onClick={() => setIsOpen(false)} theme="secondary" className="mr-s">
							Cancel
						</Button>
						<Button onClick={() => setIsOpen(false)}>Accept</Button>
					</div>
				</DialogFooter>
			</Dialog>
		</div>
	);
};
