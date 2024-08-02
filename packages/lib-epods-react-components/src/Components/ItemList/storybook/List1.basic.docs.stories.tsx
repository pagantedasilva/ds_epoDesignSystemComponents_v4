import { Primary } from '@storybook/addon-docs/blocks';
import React, { useState } from 'react';
import { ButtonLists } from '../';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
export default {
  title: 'Navigation/ListItem/Basic',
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

export const Basic = () => {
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
      label: 'Disabled item',
      disabled: true,
    },
    {
      id: '3',
      onClick: () => {
        toggleSelect('3');
      },
      label: 'Custom item',
      customLayout: (
        <div>
          <div>
            <b>Custom item</b>
          </div>
          <div>
            <small>Custom layout</small>
          </div>
        </div>
      ),
    },
    {
      id: '4',
      onClick: () => {
        toggleSelect('4');
      },
      label: 'Basic item with icon',
      icon: 'mode_edit',
    },
    {
      id: '5',
      onClick: () => {
        toggleSelect('5');
      },
      label: 'Disabled item with icon',
      icon: 'mode_edit',
      disabled: true,
    },
    {
      id: '6',
      onClick: () => {
        toggleSelect('6');
      },
      label: 'Custom item with icon',
      icon: 'mode_edit',
      customLayout: (
        <div>
          <div>
            <b>Custom item</b>
          </div>
          <div>
            <small>Custom layout with icon</small>
          </div>
        </div>
      ),
    },
    {
      id: '7',
      onClick: () => {
        toggleSelect('7');
      },
      label: 'Icon false item',
      icon: false,
    },
  ];

  const [selectedOption, setSelectedOption] = useState<string>();

  const toggleSelect = (id) => {
    setSelectedOption(id);
  };

  return (
    <div style={{ height: '850px', maxWidth: '250px' }}>
      <ButtonLists items={items} />
      <hr />
      <p>
        <b>Clicked: </b> {selectedOption}
      </p>
    </div>
  );
};
