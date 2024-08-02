import React, { useState } from 'react';
import { FormControl } from '../../Form-control';
import { Dropdown, DropdownProps } from '..';
import { useStyletron } from '../../../Themes';
import { Value } from '../types';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { Link } from '../../Link';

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
    textMultiSummary: {
      table: { category: 'Theming and layout' },
    },
    clearable: { table: { category: 'Theming and layout' } },
    isLoading: { table: { category: 'Theming and layout' } },
    maxDropdownHeight: { table: { category: 'Theming and layout' } },
    size: {
      table: { category: 'Theming and layout' },
      control: { type: 'radio', options: ['mini', 'compact', 'default', 'large'] },
      defaultValue: 'default',
    },
    itemBefore: { table: { disable: true } },
    itemAfter: { table: { disable: true } },
    type: { table: { category: 'Theming and layout' } },
    icon: { table: { category: 'Theming and layout' } },
    autoFocus: { table: { disable: true } },
    backspaceRemoves: { table: { disable: true } },
    closeOnSelect: { table: { disable: true } },
    creatable: { table: { disable: true } },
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
    epo: 'drupal-playground',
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

export const PlaygroundLite = ({ positive, error, disabled, size, ...args }: DropdownProps) => {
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
        disabled={disabled}
        error={error}
        positive={positive}
        size={size}
        caption="Optional help text"
        label={
          <>
            Dropdown example <span className="regular">(optional)</span>
          </>
        }
      >
        <Dropdown
          {...args}
          size={size}
          className={css({ maxWidth: '400px' })}
          id="epo-dropdown-97586"
          value={value}
          onChange={(params) => setValue(params.value)}
          options={options}
          itemAfter={
            <div className={css({ textAlign: 'center' })}>
              <Link href="#">See all results</Link>
            </div>
          }
          dropdownTopElement={<p className="border rounded bg-canvas p-m m-s">Top element</p>}
        ></Dropdown>
      </FormControl>
    </div>
  );
};
