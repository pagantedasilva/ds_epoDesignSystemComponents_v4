import React, { useState } from 'react';
import { FormControl } from '../../Form-control';
import { DocDropdown as Dropdown, IPropTypes } from './DropdownDoc';
import { MIcon } from '../../Icon';
import { useStyletron } from '../../../Themes';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { Value } from '../types';

import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
export default {
	title: 'Drupal/Forms/Dropdown',
	component: Dropdown,
	argTypes: {
		preset: { table: { category: 'Theming and layout' } },
		error: { table: { category: 'Theming and layout' } },
		positive: { table: { category: 'Theming and layout' } },
		disabled: { table: { category: 'Theming and layout' } },
		readOnly: { table: { category: 'Theming and layout' } },
		placeholder: { table: { disable: true } },
		textMultiSummary: { table: { disable: true } },
		size: { table: { category: 'Theming and layout' } },
		clearable: { table: { category: 'Theming and layout' } },
		isLoading: { table: { category: 'Theming and layout' } },
		maxDropdownHeight: { table: { category: 'Theming and layout' } },
		itemBefore: { table: { disable: true } },
		itemAfter: { table: { disable: true } },
		icon: { table: { category: 'Theming and layout' } },
		autoFocus: { table: { disable: true } },
		backspaceRemoves: { table: { disable: true } },
		closeOnSelect: { table: { category: 'Interaction' } },
		creatable: { table: { category: 'Interaction' } },
		deleteRemoves: { table: { disable: true } },
		openOnClick: { table: { disable: true } },
		escapeClearsValue: { table: { disable: true } },
		startOpen: { table: { disable: true } },
		multi: { table: { category: 'Interaction' } },
		noResultsMsg: { table: { disable: true } },
		searchable: { table: { category: 'Interaction' } },
		type: { table: { category: 'Interaction' } },
		badge: { table: { disable: true } },
		getOptionLabel: { table: { disable: true } },
		getValueLabel: { table: { disable: true } },
		onBlur: { table: { disable: true } },
		onBlurResetsInput: { table: { disable: true } },
		onChange: { table: { disable: true } },
		onFocus: { table: { disable: true } },
		onInputChange: { table: { disable: true } },
		onCloseResetsInput: { table: { disable: true } },
		onSelectResetsInput: { table: { disable: true } },
		onOpen: { table: { disable: true } },
		onClose: { table: { disable: true } },
		mountNode: { table: { disable: true } },
		options: { table: { disable: true } },
		required: { table: { disable: true } },
		value: { table: { disable: true } },
		filterOptions: { table: { disable: true } },
		filterOutSelected: { table: { disable: true } },
		labelKey: { table: { disable: true } },
		valueKey: { table: { disable: true } },
		backspaceClearsInputValue: { table: { disable: true } },
		controlRef: { table: { disable: true } },
		PopoverProps: { table: { disable: true } },
		PopoverBodyProps: { table: { disable: true } },
		ControlContainerStyle: { table: { disable: true } },
		DropdownContainerStyle: { table: { disable: true } },
		DropdownStyle: { table: { disable: true } },
		IconsContainerStyle: { table: { disable: true } },
		dropdownTopElement: { table: { disable: true } },
		dropdownBottomElement: { table: { disable: true } },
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
    background: #333;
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

export const PlaygroundLite = ({ ...args }: IPropTypes) => {
	const [value, setValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);
	const [css, theme] = useStyletron();
	const options = [
		{ label: 'AntiqueWhite', id: '#FAEBD7' },
		{ label: 'Aqua', id: '#00FFFF' },
		{ label: 'Aquamarine', id: '#7FFFD4' },
		{ label: 'Azure', id: '#F0FFFF' },
		{ label: 'Beige', id: '#F5F5DC' },
	];
	return (
		<div
			className="p-xs my-0"
			style={{
				width: '400px',
				height: '300px',
			}}
		>
			<FormControl
				caption="Optional help text"
				label={
					<>
						Dropdown example <span className="regular">(optional)</span>
					</>
				}
			>
				<Dropdown
					{...args}
					startOpen
					className={css({ maxWidth: '400px' })}
					id="epo-dropdown-97586"
					value={value}
					onChange={params => setValue(params.value)}
					options={options}
				></Dropdown>
			</FormControl>
		</div>
	);
};
