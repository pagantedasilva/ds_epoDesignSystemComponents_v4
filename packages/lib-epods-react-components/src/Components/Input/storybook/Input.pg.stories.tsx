import React, { useState } from 'react';

import { DocInput as Input, IPropTypes } from './InputDoc';
import { FormControl } from '../../Form-control';
import { Button } from '../../Button';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';

import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
export default {
	title: 'Drupal/Forms/Input',
	component: Input,
	argTypes: {
		clearable: { table: { category: 'Theme and layout' } },
		disabled: { table: { category: 'Theme and layout' } },
		readOnly: { table: { category: 'Theme and layout' } },
		size: { table: { disable: true } },
		iconBefore: { table: { category: 'Theme and layout' } },
		iconAfter: { table: { category: 'Theme and layout' } },
		placeholder: { table: { disable: true } },
		positive: { table: { category: 'Theme and layout' } },
		error: { table: { category: 'Theme and layout' } },
		warning: { table: { disable: true } },
		type: { table: { category: 'Theme and layout' } },
		value: { table: { disable: true } },
		clearOnEscape: { table: { disable: true } },
		inputMode: { table: { disable: true } },
		pattern: { table: { disable: true } },
		required: { table: { disable: true } },
		autoComplete: { table: { disable: true } },
		autoFocus: { table: { disable: true } },
		max: { table: { disable: true } },
		maxLength: { table: { disable: true } },
		min: { table: { disable: true } },
		onBlur: { table: { disable: true } },
		onChange: { table: { disable: true } },
		onFocus: { table: { disable: true } },
		onKeyDown: { table: { disable: true } },
		onKeyPress: { table: { disable: true } },
		onKeyUp: { table: { disable: true } },
		inputRef: { table: { disable: true } },
		'aria-errormessage': { table: { disable: true } },
		'aria-describedby': { table: { disable: true } },
		'aria-label': { table: { disable: true } },
		'aria-labelledby': { table: { disable: true } },
		// -----------------------------------
		id: { table: { disable: true } },
		key: { table: { disable: true } },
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
						.sbdocs.sbdocs-content {max-width: none;width: 99.6%;} .sbdocs.sbdocs-wrapper{padding: 0}  #anchor--drupal-overlays-dialog--info     {position: relative; z-index: 100;} .docstable table tr th:not(:first-child):not(:last-child), .docstable table tr td:not(:first-child):not(:last-child) { display: none }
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

export const PlaygroundLite = ({ error, positive, disabled, ...args }: IPropTypes) => {
	const [value, setValue] = useState('Default');
	const myRef = React.createRef();
	return (
		<div
			className="p-xs my-0"
			style={{
				width: '40rem',
			}}
		>
			<FormControl
				caption="Optional help text	"
				error={error}
				positive={positive}
				disabled={disabled}
				label={
					<>
						Input example <span className="regular">(optional)</span>
					</>
				}
			>
				<Input
					{...args}
					inputRef={myRef}
					tabIndex={0}
					name="name"
					id="id-input"
					data-test="test"
					value={value}
					aria-label="Real label"
					onChange={(e: any) => {
						setValue(e.target.value);
						console.log(myRef);
					}}
				/>
			</FormControl>
		</div>
	);
};
