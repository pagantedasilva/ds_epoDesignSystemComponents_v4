import React, { useState } from 'react';
import { FormControl } from '../../Form-control';
import { Dropdown } from '..';
import { useStyletron } from '../../../Themes';
import { ISmartProps, Value } from '../types';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { MIcon } from '../../Icon';
import { DropdownButton } from '../../Dropdown-button';
import { focusRingOutline } from '../../../Themes/base/focusRing';

export default {
  title: 'Forms/Select/IPad Issues',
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

export const IssueOpenKeyboardOnSelectPreset = (args: ISmartProps) => {
  const [value, setValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);

  const [item, setItem] = React.useState(null);
  const [chevron, setChevron] = React.useState('keyboard_arrow_down');
  const [isOpen, setOpen] = useState<boolean>(false);
  const [css] = useStyletron();
  const [dditems, setDditems] = React.useState([
    { label: 'Aqua', id: '#00FFFF' },
    { label: 'Aquamarine', id: '#7FFFD4' },
    { label: 'Azure', id: '#F0FFFF' },
    { label: 'Beige', id: '#F5F5DC' },
  ]);
  const itemRef = React.useRef<any>();

  return (
    <div style={{ width: '400px' }} ref={itemRef}>
      <p>The issue is: when a just select Dropdown is open, it opens a floating keyboard on iPad.</p>
      <FormControl label="Dropdown example">
        <Dropdown
          labelKey="label"
          id="dynamicId-201"
          valueKey="id"
          searchable={false}
          clearable={false}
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

      <h2>Possible solutions</h2>
      <p>
        Apply some overrides to define the inner HTML input element as readonly. Forcing to developer to manage the
        value programatically.
      </p>

      <FormControl label="Dropdown example">
        <Dropdown
          labelKey="label"
          id="dynamicId-201"
          valueKey="id"
          searchable={false}
          clearable={false}
          value={value}
          onChange={(params) => setValue(params.value)}
          options={[
            { label: 'Aqua', id: '#00FFFF' },
            { label: 'Aquamarine', id: '#7FFFD4' },
            { label: 'Azure', id: '#F0FFFF' },
            { label: 'Beige', id: '#F5F5DC' },
          ]}
          overrides={{
            Input: {
              props: ({ ...propsinput }) => ({
                ...propsinput,
                readonly: true,
              }),
            },
          }}
        />
      </FormControl>

      <h2>Alternatives</h2>
      <p>Using and alternative componenent: DropdownButton.</p>

      <FormControl label="Dropdown example">
        <DropdownButton
          buttonClassName={`w-100 justify-content-between text-primary bg 
            ${css(isOpen ? focusRingOutline : {})} 
            ${css({ ':focus': { ...focusRingOutline, boxShadow: 'none !important' } })}`}
          className="w-100"
          theme="tertiary"
          styleListContainer={{
            width: itemRef.current ? itemRef.current.offsetWidth + 'px' : '350px',
          }}
          iconChevron={isOpen ? 'keyboard_arrow_up' : 'keyboard_arrow_down'}
          items={[{ label: 'Item one' }, { label: 'Item two' }, { label: 'Item three' }, { label: 'Item four' }]}
          onItemSelect={(item: any) => {
            setItem(item['item'].label);
            setChevron('keyboard_arrow_down');
            setOpen(false);
          }}
          popoverListOverrides={{
            Option: {
              props: {
                overrides: {
                  ListItem: {
                    props: (...optionsProps) => {
                      const isSelected = optionsProps[0]['item']['label'] == item;
                      return {
                        ...optionsProps[0],
                        'aria-selected': isSelected,
                        className: `${isSelected && 'bg-active'} ${optionsProps[0]['className']}`,
                      };
                    },
                  },
                },
              },
            },
          }}
          popoverProps={
            {
              isOpen: isOpen,
              onClickOutside: () => {
                setOpen(false);
              },
              onClick: () => {
                setOpen(!isOpen);
              },
            } as any
          }
        >
          {item || 'Select any item'}
        </DropdownButton>
      </FormControl>
    </div>
  );
};
