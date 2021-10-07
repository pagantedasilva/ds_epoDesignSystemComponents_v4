import React, { useState } from 'react';
import { DocCheckbox as _Checkbox, IPropTypes } from './CheckboxDoc';
import '@epo/css-framework/lib/index.min.css';
import { useStyletron } from '../../../Themes';
import { FormControl } from '../../Form-control';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';

import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { Checkbox } from '..';
export default {
	title: 'Drupal/Forms/Checkbox',
	component: _Checkbox,
	argTypes: {
		checked: { table: { disable: true } },
		disabled: { table: { category: 'Status' } },
		error: { table: { category: 'Status' } },
		isIndeterminate: { table: { category: 'Status' } },
		checkmarkIcon: { table: { disable: true } },
		checkmarkIconActive: { table: { disable: true } },
		labelPlacement: { table: { category: 'Content' }, options: ['right', 'left'] },
		children: { table: { category: 'Content' }, defaultValue: 'Checkbox label' },
		description: {
			table: { category: 'Content' },
			defaultValue: 'Medium description. Medium description. Medium description',
		},
		autoFocus: { table: { disable: true } },
		onBlur: { table: { disable: true } },
		onChange: { table: { disable: true } },
		onFocus: { table: { disable: true } },
		onMouseDown: { table: { disable: true } },
		onMouseUp: { table: { disable: true } },
		onMouseEnter: { table: { disable: true } },
		onMouseLeave: { table: { disable: true } },
		required: { table: { disable: true } },
		title: { table: { disable: true } },
		inputRef: { table: { disable: true } },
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
						.sbdocs.sbdocs-content {max-width: none;width: 99.6%;} .sbdocs.sbdocs-wrapper{padding: 0}  .docstable table  tr th:not(:first-child):not(:last-child), .docstable table tr td:not(:first-child):not(:last-child) { display: none }
						`}
					</style>
					{/* <Title /> */}
					{/* <Subtitle /> */}
					{/* <Description /> */}
					<Primary />
					<ArgsTable story={PRIMARY_STORY} />
					{/* <Stories /> */}
				</div>
			),
		},
	},
};

export const PlaygroundLite = ({
	children = 'Checkbox label',
	description = 'Medium description. Medium description. Medium description',
	...args
}: IPropTypes) => {
	const [value, setValue] = useState(false);
	return (
		<div
			className="p-m my-0"
			style={{
				width: '50rem',
			}}
		>
			<Checkbox
				{...args}
				aria-label="Checkbox label"
				data-attr="custom attr"
				description={description}
				checked={value}
				onChange={(e: any) => {
					setValue(e.target.checked);
					args.onChange && args.onChange(e);
				}}
			>
				{children}
			</Checkbox>
		</div>
	);
};
