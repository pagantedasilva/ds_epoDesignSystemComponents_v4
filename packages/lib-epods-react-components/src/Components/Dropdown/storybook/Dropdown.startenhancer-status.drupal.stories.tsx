import React, { useState } from 'react';
import { FormControl } from '../../Form-control';
import { Dropdown, DropdownProps } from '..';
import { useStyletron } from '../../../Themes';
import { ISmartProps, Value } from '../types';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { MIcon } from '../../Icon';

export default {
  title: 'Drupal/Forms/Dropdown/StartEnhancerStatus',
  component: Dropdown,
  parameters: {
    epo: 'drupal-playground',
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
      source: {
        type: 'code',
        code: `export const ItemBeforeDependingOnStatus = (args: ISmartProps) => {
	const [value, setValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);
	const beforeOptions = {
		default: (
			<span style={{ paddingRight: '8px' }}>
				<MIcon icon="check" color="transparent" />
			</span>
		),
		selected: (
			<span style={{ paddingRight: '8px' }}>
				<MIcon icon="check" color="var(--epods--color-text-primary-action)" />
			</span>
		),
	};
	return (
		<div style={{ width: '400px' }}>
			<FormControl
				caption="Optional help text"
				label={
					<>
						Dropdown example <span className="regular">(optional)</span>
					</>
				}
			>
				<Dropdown
					labelKey="label"
					valueKey="id"
					searchable={false}
					clearable={false}
					itemBefore={beforeOptions}
					value={value}
					onChange={params => setValue(params.value)}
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
};`,
      },
    },
  },
};

export const Example = (args: ISmartProps) => {
  const [value, setValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);
  const beforeOptions = {
    default: (
      <span style={{ paddingRight: '8px' }}>
        <MIcon icon="check" color="transparent" />
      </span>
    ),
    selected: (
      <span style={{ paddingRight: '8px' }}>
        <MIcon icon="check" color="var(--epods--color-text-primary-action)" />
      </span>
    ),
  };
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
          labelKey="label"
          id="dynamicId-201"
          valueKey="id"
          searchable={false}
          clearable={false}
          itemBefore={beforeOptions}
          value={value}
          onChange={(params) => setValue(params.value)}
          options={[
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
