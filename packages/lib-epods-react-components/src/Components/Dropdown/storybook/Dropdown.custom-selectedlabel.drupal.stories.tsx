import React, { useState } from 'react';
import { FormControl } from '../../Form-control';
import { Dropdown, DropdownProps } from '..';
import { useStyletron } from '../../../Themes';
import { ISmartProps, Value } from '../types';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { MIcon } from '../../Icon';

export default {
  title: 'Drupal/Forms/Dropdown/CustomSelectedLabel',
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
        code: `export const CustomSelectedLabel = (args: ISmartProps) => {
	const [value, setValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);

	const customValueLabel = ({ option }: any) => {
		const styles = (color: string) => {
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
			<React.Fragment>
				<div style={{ display: 'flex', alignItems: 'center' }}>
					<span style={styles(option.id)}></span> <span style={{ flex: '1 1 auto' }}>{option.label}</span>
				</div>
			</React.Fragment>
		);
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
						{ label: 'Aqua', id: '#00FFFF' },
						{ label: 'Aquamarine', id: '#7FFFD4' },
						{ label: 'Azure', id: '#F0FFFF' },
						{ label: 'Beige', id: '#F5F5DC' },
					]}
					labelKey="label"
					valueKey="id"
					searchable={false}
					clearable={false}
					getValueLabel={customValueLabel}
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

  const customValueLabel = ({ option }: any) => {
    const styles = (color: string) => {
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
      <React.Fragment>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <span style={styles(option.id)}></span> <span style={{ flex: '1 1 auto' }}>{option.label}</span>
        </div>
      </React.Fragment>
    );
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
            { label: 'Aqua', id: '#00FFFF' },
            { label: 'Aquamarine', id: '#7FFFD4' },
            { label: 'Azure', id: '#F0FFFF' },
            { label: 'Beige', id: '#F5F5DC' },
          ]}
          labelKey="label"
          valueKey="id"
          searchable={false}
          clearable={false}
          getValueLabel={customValueLabel}
          value={value}
          onChange={(params) => setValue(params.value)}
        />
      </FormControl>
    </div>
  );
};
