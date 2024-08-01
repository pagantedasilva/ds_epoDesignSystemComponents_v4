import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, Stories } from '@storybook/addon-docs/blocks';
import React, { MouseEvent, useCallback, useState } from 'react';
import { ButtonLists } from '../';
import { Button } from '../../Button';
import { focusRingInset } from '../../../Themes/base/focusRing';
import { ButtonGroup } from '../../Button-group';
export default {
  title: 'Navigation/ListItem/Submenus',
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

export const Submenus = () => {
  const items = [
    {
      id: '1',
      label: 'Subitems',
      icon: 'search',
      items: [
        {
          id: '11',
          onClick: () => {
            toggleSelect('11');
          },
          label: 'Item One.One',
        },
        {
          id: '12',
          onClick: () => {
            toggleSelect('12');
          },
          label: 'Item One.Two',
        },
      ],
    },
    {
      id: '2',
      onClick: () => {
        toggleSelect('2');
      },
      label: 'Split with custom content',
      icon: 'search',
      split: true,
      splitContent: (
        <div>
          <h5 className="border-bottom border-light m-0 mb-s">Title:</h5>
          <p>Some custom content/placeholder.</p>
        </div>
      ),
    },
    {
      id: '3',
      onClick: () => {
        toggleSelect('3');
      },
      label: 'Split with subitems',
      icon: 'search',
      split: true,
      items: [
        {
          id: '31',
          onClick: () => {
            toggleSelect('31');
          },
          label: 'Item Three.One',
        },
        {
          id: '32',
          onClick: (data) => {
            toggleSelect('32');
          },
          label: 'Item Three.Two',
          items: [
            {
              id: '321',
              onClick: () => {
                toggleSelect('321');
              },
              label: 'Item Three.Two.One',
            },
            {
              id: '322',
              onClick: () => {
                toggleSelect('322');
              },
              label: 'Item Three.Two.Two',
            },
          ],
        },
      ],
    },
    {
      id: '4',
      onClick: () => {
        toggleSelect('4');
      },
      label: 'Split with subitems and custom content',
      icon: 'search',
      split: true,
      splitContent: <h5 className="border-bottom border-light m-0 mb-s">Title:</h5>,
      items: [
        {
          id: '41',
          onClick: () => {
            toggleSelect('41');
          },
          label: 'Item Four.One',
        },
        {
          id: '42',
          onClick: (data) => {
            toggleSelect('42');
          },
          label: 'Item Four.Two',
          split: true,
          items: [
            {
              id: '421',
              onClick: () => {
                toggleSelect('421');
              },
              label: 'Item Four.Two.One',
            },
            {
              id: '422',
              onClick: () => {
                toggleSelect('422');
              },
              label: 'Item Four.Two.Two',
            },
          ],
        },
      ],
    },
  ];

  const [selectedOption, setSelectedOption] = useState<string>();

  const toggleSelect = (id) => {
    setSelectedOption(id);
  };

  return (
    <div style={{ height: '850px', maxWidth: '350px' }}>
      <ButtonLists items={items} />
      <hr />
      <p>
        <b>Clicked: </b> {selectedOption}
      </p>
    </div>
  );
};
