import { Primary } from '@storybook/addon-docs';
import React, { useState } from 'react';
import { Dropdown as Select } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { FormControl } from '../../Form-control';
import { MIcon } from '../../Icon';
import { Value } from '../types';

export default {
  title: 'Forms/Select/Patterns/Start Enhancer Status',
  component: Select,
  parameters: {
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
    },
  },
};

export const StartEnhancerStatus = () => {
  const [value, setValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);
  const beforeOptions = {
    default: () => (
      <span style={{ paddingRight: '8px' }}>
        <MIcon icon="check" color="transparent" />
      </span>
    ),
    selected: () => (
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
            Select example <span className="regular">(optional)</span>
          </>
        }
      >
        <Select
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
