import React, { useState } from 'react';
import { FormControl } from '../../Form-control';
import { Dropdown } from '..';
import { useStyletron } from '../../../Themes';
import { ISmartProps, Value } from '../types';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { MIcon } from '../../Icon';

export default {
  title: 'Forms/Dropdown/Patterns/End Enhancer Label Info',
  component: Dropdown,
  parameters: {
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
      source: {
        type: 'code',
        code: `export const ItemAfterDependingOnLabelInfo = (args: ISmartProps) => {
	const [value, setValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);
	const afterOptions = (color: string) => {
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
						{
							label: 'Aqua',
							id: '#00FFFF',
							after: (
								<>
									<span style={afterOptions('#00FFFF')}></span> #00FFFF
								</>
							),
						},
						{
							label: 'Aquamarine',
							id: '#7FFFD4',
							after: (
								<>
									<span style={afterOptions('#7FFFD4')}></span> #7FFFD4
								</>
							),
						},
						{
							label: 'Azure',
							id: '#F0FFFF',
							after: (
								<>
									<span style={afterOptions('#F0FFFF')}></span> #F0FFFF
								</>
							),
						},
						{
							label: 'Beige',
							id: '#F5F5DC',
							after: (
								<>
									<span style={afterOptions('#F5F5DC')}></span> #F5F5DC
								</>
							),
						},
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

export const EndEnhancerLabelInfo = (args: ISmartProps) => {
  const [value, setValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);
  const [css] = useStyletron();
  const afterOptions = (color: string) => {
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
    <div style={{ width: '350px', height: '260px' }}>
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
            {
              label: 'Aqua',
              id: '#00FFFF',
              after: (
                <span
                  className="text-muted d-inline-block text-right text-regular"
                  style={{ width: 'fit-content', whiteSpace: 'nowrap' }}
                >
                  Ctrl + h
                </span>
              ),
            },
            {
              label: 'Aquamarine Aquamarine Aquamarine Aquamarine',
              id: '#7FFFD4',
              after: (
                <span
                  className="text-muted d-inline-block text-right text-regular"
                  style={{ width: 'fit-content', whiteSpace: 'nowrap' }}
                >
                  Ctrl + a
                </span>
              ),
            },
            {
              label: 'Azure',
              id: '#F0FFFF',
            },
            {
              label: 'Beige',
              id: '#F5F5DC',
            },
          ]}
          labelKey="label"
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
