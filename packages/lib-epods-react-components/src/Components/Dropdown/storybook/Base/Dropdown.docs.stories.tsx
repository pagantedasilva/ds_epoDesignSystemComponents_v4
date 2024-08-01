import React, { useState } from 'react';
import { FormControl } from '../../../Form-control';
import { Dropdown } from '../../index';
import { ISmartProps } from '../../types';
import { Dropdown as DropdownWC } from '../..';

import { MIcon } from '../../../Icon';
import { useStyletron } from '../../../../Themes';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../../Utilities/types/SharedProps';
import { Value } from '../../types';
import { Textarea } from '../../../Textarea';
import { Button } from '../../../Button';

import { Dropdown as BaseDropdown, DropdownProps } from '../../base';

export default {
  title: 'Forms/Dropdown/Variants',
  component: Dropdown,
  argTypes: {},
  parameters: {
    docs: {
      source: {
        type: 'code', // It shows all code of story not only the button definition
      },
      description: {
        component: '',
      },
    },
  },
};

export const Filter = (args: ISmartProps) => {
  const [value, setValue] = useState<Value>([
    { label: 'Azure', id: '#F0FFFF' },
    { label: 'AntiqueWhite', id: '#FAEBD7' },
  ]);
  return (
    <div style={{ width: '400px', height: '260px' }}>
      <Dropdown
        options={[
          { label: 'AliceBlue', id: '#F0F8FF' },
          { label: 'AntiqueWhite', id: '#FAEBD7' },
          { label: 'Aqua', id: '#00FFFF' },
          { label: 'Aquamarine', id: '#7FFFD4' },
          { label: 'Azure', id: '#F0FFFF' },
          { label: 'Beige', id: '#F5F5DC' },
        ]}
        value={value}
        multi
        type={'search'}
        placeholder="Select color"
        onChange={(params) => setValue(params.value)}
      />
    </div>
  );
};
const options = [
  { label: 'AntiqueWhite', id: '#FAEBD7' },
  { label: 'Aqua', id: '#00FFFF' },
  { label: 'Aquamarine', id: '#7FFFD4' },
  { label: 'Azure', id: '#F0FFFF' },
  { label: 'Beige', id: '#F5F5DC' },
];

/* export const PresetSelect = (args: ISmartProps) => {
	const [value, setValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);
	return (
		<div style={{ width: '400px' }}>
			<FormControl label="Dropdown select">
				<Dropdown
					id="epo-dropdown-97586"
					name="epo-dropdown-97586"
					preset={'select'}
					value={value}
					onChange={params => setValue(params.value)}
					options={[
						{ label: 'AntiqueWhite', id: '#FAEBD7' },
						{ label: 'Aqua', id: '#00FFFF' },
						{ label: 'Aquamarine', id: '#7FFFD4' },
						{ label: 'Azure', id: '#F0FFFF' },
						{ label: 'Beige', id: '#F5F5DC' },
					]}
					{...args}
				/>
			</FormControl>
		</div>
	);
};

export const PresetCombo = (args: ISmartProps) => {
	const [value, setValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);
	const ref = React.useRef(null);

	return (
		<div style={{ width: '400px' }}>
			<FormControl label="Dropdown combo">
				<Dropdown
					id="epo-dropdown-97586"
					name="epo-dropdown-97586"
					preset={'combo'}
					placeholder="Placeholder..."
					value={value}
					onChange={params => setValue(params.value)}
					root-ref={ref}
					options={[
						{ label: 'AntiqueWhite', id: '#FAEBD7' },
						{ label: 'Aqua', id: '#00FFFF' },
						{ label: 'Aquamarine', id: '#7FFFD4' },
						{ label: 'Azure', id: '#F0FFFF' },
						{ label: 'Beige', id: '#F5F5DC' },
					]}
					{...args}
				/>
			</FormControl>
		</div>
	);
};

export const PresetMulti = (args: ISmartProps) => {
	const [value, setValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);
	return (
		<div style={{ width: '400px' }}>
			<FormControl label="Dropdown multi-select">
				<Dropdown
					id="epo-dropdown-97586"
					name="epo-dropdown-97586"
					preset={'multi'}
					value={value}
					onChange={params => setValue(params.value)}
					options={[
						{ label: 'AntiqueWhite', id: '#FAEBD7' },
						{ label: 'Aqua', id: '#00FFFF' },
						{ label: 'Aquamarine', id: '#7FFFD4' },
						{ label: 'Azure', id: '#F0FFFF' },
						{ label: 'Beige', id: '#F5F5DC' },
					]}
					{...args}
				/>
			</FormControl>
		</div>
	);
};

export const PresetMultiTags = (args: ISmartProps) => {
	const [value, setValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);
	return (
		<div style={{ width: '400px' }}>
			<FormControl label="Dropdown multi-select with tags">
				<Dropdown
					id="epo-dropdown-97586"
					name="epo-dropdown-97586"
					preset={'multi-tags'}
					placeholder="Placeholder..."
					value={value}
					onChange={params => setValue(params.value)}
					options={[
						{ label: 'AntiqueWhite', id: '#FAEBD7' },
						{ label: 'Aqua', id: '#00FFFF' },
						{ label: 'Aquamarine', id: '#7FFFD4' },
						{ label: 'Azure', id: '#F0FFFF' },
						{ label: 'Beige', id: '#F5F5DC' },
					]}
					{...args}
				/>
			</FormControl>
		</div>
	);
}; */
export const MultiSearch = (args: ISmartProps) => {
  const [value, setValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);
  return (
    <div style={{ width: '400px', height: '260px' }}>
      <FormControl label="Dropdown multi-select with tags">
        <Dropdown
          id="epo-dropdown-97586"
          name="epo-dropdown-97586"
          multi
          placeholder="Placeholder..."
          creatable
          type="search"
          value={value}
          onChange={(params) => setValue(params.value)}
          options={[
            { label: 'AntiqueWhite', id: '#FAEBD7' },
            { label: 'Aqua', id: '#00FFFF' },
            { label: 'Aquamarine', id: '#7FFFD4' },
            { label: 'Azure', id: '#F0FFFF' },
            { label: 'Beige', id: '#F5F5DC' },
          ]}
        />
      </FormControl>
    </div>
  );
};

export const CustomWidthItemList = (args: ISmartProps) => {
  const [value, setValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);
  const [css] = useStyletron();
  return (
    <div style={{ width: '400px', height: '260px' }}>
      <FormControl
        caption="Optional help text"
        label={
          <>
            Dropdown example <span className="regular">(optional)</span>
          </>
        }
      >
        <Dropdown
          ControlContainerStyle={{ width: '200px' }}
          className={css({ width: '300px' })}
          id="epo-dropdown-97586"
          value={value}
          onChange={(params) => setValue(params.value)}
          options={options}
          {...args}
        ></Dropdown>
      </FormControl>
    </div>
  );
};
/* 
export const BaseComponent = (args: DropdownProps) => {
	const [value, setValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);
	return (
		<FormControl
			caption="Optional help text"
			label={
				<>
					<span>Dropdown component only with DS styling (no custom logic)</span>
				</>
			}
		>
			<BaseDropdown
				id="epo-dropdown-97586"
				value={value}
				onChange={params => setValue(params.value)}
				options={options}
			/>
		</FormControl>
	);
};
 */
