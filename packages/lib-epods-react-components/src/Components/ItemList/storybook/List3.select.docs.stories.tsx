import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, Stories } from '@storybook/addon-docs/blocks';
import React, { MouseEvent, useCallback, useState } from 'react';
import { ButtonLists } from '../';
import { Button } from '../../Button';
import { focusRingInset } from '../../../Themes/base/focusRing';
import { ButtonGroup } from '../../Button-group';
import { FormControl } from '../../Form-control';
import { Dropdown } from '../../Dropdown';
import { Value } from '../../Dropdown/types';
import { useStyletron } from '../../../Themes';
export default {
  title: 'Navigation/ListItem/Select',
  component: ButtonLists,
  argTypes: {},
  parameters: {
    docs: {
      source: {
        type: 'code',
        code: ``,
      },
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
    },
  },
};

export const Select = () => {
  const [css] = useStyletron();

  const items = [
    {
      id: '1',
      onClick: () => {
        toggleSelect('1');
      },
      label: 'Basic item',
    },
    {
      id: '2',
      onClick: () => {
        toggleSelect('2');
      },
      label: 'Basic item',
    },
    {
      id: '4',
      onClick: () => {
        toggleSelect('4');
      },
      label: 'Basic item',
    },
    {
      id: '5',
      onClick: () => {
        toggleSelect('5');
      },
      label: 'Basic item',
    },
    {
      id: '7',
      onClick: () => {
        toggleSelect('7');
      },
      label: 'Basic item',
    },
  ];

  const [selectedOption, setSelectedOption] = useState<string>();

  const [value, setValue] = useState<Value>([{ label: 'undefined', id: 'undefined' }]);

  const toggleSelect = (id) => {
    setSelectedOption(id);
  };

  return (
    <div style={{ height: '850px', maxWidth: '250px' }}>
      <FormControl label={'Select mode: '}>
        <Dropdown
          className={css({ maxWidth: '400px' })}
          id="select-mode"
          value={value}
          onChange={(params) => setValue(params.value)}
          options={[
            { label: 'undefined', id: 'undefined' },
            { label: 'radio', id: 'radio' },
            { label: 'checkbox', id: 'checkbox' },
          ]}
        ></Dropdown>
      </FormControl>
      <hr />
      {value[0].label == 'undefined' && <ButtonLists items={items} />}
      {value[0].label == 'radio' && <ButtonLists items={items} selectType={'radio'} />}
      {value[0].label == 'checkbox' && <ButtonLists items={items} selectType={'checkbox'} />}

      <hr />
      <p>
        <b>Clicked: </b>
        {value[0].label} {selectedOption}
      </p>
    </div>
  );
};
