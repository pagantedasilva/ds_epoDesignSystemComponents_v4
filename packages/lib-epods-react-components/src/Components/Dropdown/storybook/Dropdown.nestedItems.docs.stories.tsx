import { Primary } from '@storybook/addon-docs/blocks';
import React, { useState } from 'react';
import { Dropdown } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { FormControl } from '../../Form-control';
import { MIcon } from '../../Icon';
import { Value } from '../types';

export default {
  title: 'Forms/Dropdown/Patterns/Nested Items (Experimental)',
  component: Dropdown,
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

const FIRST_CHILD = [
  {
    id: '0',
    label: 'Go back',
    before: (
      <span className="bg-canvas borer border-light rounded d-flex align-items-center mr-s">
        <MIcon icon="keyboard_arrow_left" />
      </span>
    ),
  },
  { separator: true, disabled: true },
  { id: '11', label: 'You have to update the style' },
  { id: '12', label: '..and then the overrides props' },
  { id: '13', label: 'with a custom component' },
];

const _items = [
  {
    id: '1',
    label: 'Parent item One',
    subList: FIRST_CHILD,
    after: (
      <span className="d-flex align-items-center">
        <MIcon icon="keyboard_arrow_right" />
      </span>
    ),
  },
  { id: '2', label: 'Item Two' },
  { id: '3', label: 'Item Three' },
  { id: '4', label: 'Item Four' },
];

export const NestedItems = (args: any) => {
  const [value, setValue] = useState<Value>([]);
  const [items, setItems] = useState<any[]>(_items);
  const [isFlagOpen, setFlagOpen] = useState<boolean>(false);

  const selectHandler = (params) => {
    if (params.value[0].id == '1') {
      setItems(FIRST_CHILD);
    } else if (params.value[0].id == '0') {
      setItems(_items);
    } else {
      setValue(params.value);
      setFlagOpen(false);
    }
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
          options={items}
          labelKey="label"
          id="dynamicId-101"
          valueKey="id"
          searchable={false}
          clearable={false}
          value={value}
          onChange={selectHandler}
          onOpen={() => setFlagOpen(true)}
          onBlur={() => setFlagOpen(false)}
          overrides={{
            Popover: {
              props: {
                isOpen: isFlagOpen,
              },
            },
          }}
        />
      </FormControl>
    </div>
  );
};
