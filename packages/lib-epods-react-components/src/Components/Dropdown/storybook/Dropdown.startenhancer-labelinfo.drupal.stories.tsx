import React, { useState } from 'react';
import { FormControl } from '../../Form-control';
import { Dropdown, DropdownProps } from '..';
import { useStyletron } from '../../../Themes';
import { ISmartProps, Value } from '../types';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { MIcon } from '../../Icon';

export default {
  title: 'Drupal/Forms/Dropdown/StartEnhancerLabelInfo',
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
        code: `export const ItemBeforeDependingOnLabelInfo = (args: ISmartProps) => {
	const [value, setValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);

	const beforeOptions = (color: string) => {
		return {
			marginRight: '8px',
			height: '16px',
			width: '16px',
			borderRadius: '4px',
			display: 'inline-block',
			backgroundColor: color,
			border: '1px solid #999',
		};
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
					options={[
						{ label: 'Aqua', id: '#00FFFF', before: <span style={beforeOptions('#00FFFF')}></span> },
						{ label: 'Aquamarine', id: '#7FFFD4', before: <span style={beforeOptions('#7FFFD4')}></span> },
						{ label: 'Azure', id: '#F0FFFF', before: <span style={beforeOptions('#F0FFFF')}></span> },
						{ label: 'Beige', id: '#F5F5DC', before: <span style={beforeOptions('#F5F5DC')}></span> },
					]}
					labelKey="label"
					valueKey="id"
					searchable={false}
					clearable={false}
					value={value}
					onChange={params => setValue(params.value)}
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

  const beforeOptions = (color: string) => {
    return {
      marginRight: '8px',
      height: '16px',
      width: '16px',
      borderRadius: '4px',
      display: 'inline-block',
      backgroundColor: color,
      border: '1px solid #999',
    };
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
          options={[
            { label: 'Aqua', id: '#00FFFF', before: <span style={beforeOptions('#00FFFF')}></span> },
            { label: 'Aquamarine', id: '#7FFFD4', before: <span style={beforeOptions('#7FFFD4')}></span> },
            { label: 'Azure', id: '#F0FFFF', before: <span style={beforeOptions('#F0FFFF')}></span> },
            { label: 'Beige', id: '#F5F5DC', before: <span style={beforeOptions('#F5F5DC')}></span> },
          ]}
          labelKey="label"
          id="dynamicId-101"
          valueKey="id"
          searchable={false}
          clearable={false}
          value={value}
          onChange={(params) => setValue(params.value)}
        />
      </FormControl>
    </div>
  );
};
