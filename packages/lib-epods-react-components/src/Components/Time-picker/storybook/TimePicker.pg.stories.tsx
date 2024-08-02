import React, { useState } from 'react';
import { FormControl } from '../../Form-control';
import { useStyletron } from '../../../Themes';
import { Label } from '../../Typography';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
//import { TimePicker } from 'baseui/timepicker';
import { TimePicker, TimePickerProps } from '../';
let date = new Date();
console.log(date.toLocaleDateString());

export default {
  title: 'Drupal/Forms/TimePicker',
  component: TimePicker,
  argTypes: {
    format: {
      table: { category: 'Control' },
      control: { type: 'radio', options: ['12', '24'] },
      defaultValue: '12',
    },
    creatable: {
      table: { category: 'Control' },
      control: { type: 'boolean' },
    },
    nullable: {
      table: { category: 'Control' },
      control: { type: 'boolean' },
    },
    step: {
      table: { category: 'Control' },
      defaultValue: 3600,
    },
    value: { table: { category: 'Control' } },
    minTime: {
      table: { category: 'Control' },
      defaultValue: new Date(date.toDateString()),
    },
    maxTime: { table: { category: 'Control' } },
    error: {
      table: { category: 'Theming and layout' },
      control: { type: 'boolean' },
    },
    positive: {
      table: { category: 'Theming and layout' },
      control: { type: 'boolean' },
    },
    disabled: {
      table: { category: 'Theming and layout' },
      control: { type: 'boolean' },
    },
    readOnly: {
      table: { category: 'Theming and layout' },
      control: { type: 'boolean' },
    },
    placeholder: {
      table: { category: 'Control' },
      control: { type: 'text' },
    },
    clearable: {
      table: { disable: true },
      control: { type: 'boolean' },
    },
    isLoading: {
      table: { category: 'Theming and layout' },
      control: { type: 'boolean' },
    },
    maxDropdownHeight: {
      table: { category: 'Theming and layout' },
      control: { type: 'text' },
    },
    size: {
      table: { category: 'Theming and layout' },
      control: { type: 'radio', options: ['mini', 'compact', 'default', 'large'] },
    },
    itemBefore: {
      table: { category: 'Theming and layout' },
      control: { type: 'text' },
    },
    itemAfter: {
      table: { category: 'Theming and layout' },
      control: { type: 'text' },
    },
    type: { table: { disable: true } },
    icon: {
      table: { category: 'Theming and layout' },
      control: { type: 'text' },
    },
    autoFocus: { table: { disable: true } },
    backspaceRemoves: { table: { disable: true } },
    closeOnSelect: { table: { disable: true } },
    deleteRemoves: { table: { disable: true } },
    openOnClick: { table: { disable: true } },
    escapeClearsValue: { table: { disable: true } },
    startOpen: { table: { disable: true } },
    multi: { table: { disable: true } },
    noResultsMsg: { table: { disable: true } },
    searchable: { table: { disable: true } },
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
    epo: 'drupal-playground',
    docs: {
      source: {
        type: 'code', // It shows all code of story not only the button definition
        code: `export const Example = ({ value, onChange, minTime, ...args }: TimePickerProps) => {
	const [val, setValue] = React.useState(
		new Date()
	);

	const date = new Date();

	return (
		<div style={{ maxWidth: '450px', height: '250px' }}>
			<Label for="tp-example" className="mb-s">Experimental TimePicker:</Label>
			<TimePicker
				id="tp-example"
				value={val}
				onChange={date => setValue(date)}
				minTime={new Date(date.toDateString())}
				{...args}
			/>
		</div>
	);
};`,
      },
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

export const PlaygroundLite = ({ value, onChange, ...args }: TimePickerProps) => {
  const [val, setValue] = React.useState(new Date());

  return (
    <div style={{ maxWidth: '450px', height: '250px' }}>
      <Label for="tp-example" className="mb-s">
        Experimental TimePicker:
      </Label>
      <TimePicker id="tp-example" value={val} onChange={(date) => setValue(date)} {...args} />
    </div>
  );
};
