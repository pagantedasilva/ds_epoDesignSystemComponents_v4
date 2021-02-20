import React, { useState } from 'react';
import { DocDialog as Dialog, IPropTypes } from './DialogDoc';
import '@epo/css-framework-alpha/lib/index.min.css';
import { useStyletron } from '../../../Themes';
import { FormControl } from '../../Form-control';
import { Button } from '../../Button';

export default {
	title: 'Overlays/Dialog',
	component: Dialog,
	argTypes: {
		checked: { table: { category: 'Status' } },
		disabled: { table: { category: 'Status' } },
		error: { table: { category: 'Status' } },
		isIndeterminate: { table: { category: 'Status' } },
		checkmarkIcon: { table: { category: 'Theming and layout' } },
		checkmarkIconActive: { table: { category: 'Theming and layout' } },
		labelPlacement: { table: { category: 'Content' } },
		children: { table: { category: 'Content' } },
		description: { table: { category: 'Content' } },
		autoFocus: { table: { category: 'Content' } },
		onBlur: { table: { category: 'Events' }, action: 'onBlur' },
		onChange: { table: { category: 'Events' }, action: 'onChange' },
		onFocus: { table: { category: 'Events' }, action: 'onFocus' },
		onMouseDown: { table: { category: 'Events' } },
		onMouseUp: { table: { category: 'Events' } },
		onMouseEnter: { table: { category: 'Events' } },
		onMouseLeave: { table: { category: 'Events' } },
		'aria-attrs': { table: { category: 'Generic attributes' } },
		'data-attrs': { table: { category: 'Generic attributes' } },
		id: { table: { category: 'Generic attributes' } },
		className: { table: { category: 'Generic attributes' } },
		HtmlKey: { table: { category: 'Generic attributes' } },
		HtmlRef: { table: { category: 'Generic attributes' } },
		HtmlTitle: { table: { category: 'Generic attributes' } },
		name: { table: { category: 'Generic attributes' } },
		tabIndex: { table: { category: 'Generic attributes' } },
		required: { table: { category: 'BaseWeb input attributes' } },
		title: { table: { category: 'BaseWeb input attributes' } },
		inputRef: { table: { category: 'BaseWeb input attributes' } },
	},
	parameters: {
		actions: {
			//argTypesRegex: '^on.*',
			//handles: ['mouseover', 'click .btn'],
		},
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

export const Info = (icon="edit", cancelButton="Alterntative text", header="Dialog Header", args: IPropTypes) => {
	const [isOpen, setIsOpen] = useState(false);
	return (
		<>
			<Button onClick={() => setIsOpen(true)}>Open dialog</Button>
			<Dialog
                {...args}
				isOpen={isOpen}
				onClose={() => setIsOpen(false)}
				header={header}
				icon={icon}
				cancelButton={cancelButton}
                onCancelButton={() => console.log('Cancel')}
                onPrimaryButton={() => console.log('primary')}
			>
				<h4>Props:</h4>
				<p>
                    Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare faucibus ex, non facilisis nisl. Maecenas aliquet mauris ut tempus.
				</p>
			</Dialog>
		</>
	);
};
