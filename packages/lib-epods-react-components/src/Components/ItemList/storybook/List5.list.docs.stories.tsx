import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, Stories } from '@storybook/addon-docs/blocks';
import React, { MouseEvent, useCallback, useState } from 'react';
import { ButtonLists } from '../';
import { Button } from '../../Button';
import { focusRingInset } from '../../../Themes/base/focusRing';
import { ButtonGroup } from '../../Button-group';
export default {
  title: 'Navigation/ListItem/List',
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

export const List = () => {
  const items = [
    {
      id: '1',
      onClick: () => {
        console.log('click 1');
        toggleSelect('1');
      },
      label: 'Item One',
      icon: 'mode_edit',
      selected: true,
    },
    {
      id: '2',
      onClick: () => {
        console.log('click 2');
        toggleSelect('2');
      },
      label: 'Item Two',
      icon: 'search',
      disabled: true,
    },
    {
      id: '4',
      onClick: () => {
        console.log('click 4');
        toggleSelect('4');
      },
      label: 'Item Four',
      icon: 'mode_edit',
      customLayout: (
        <div>
          <div>
            <b>Title</b>
          </div>
          <div>
            <small>Custom layout</small>
          </div>
        </div>
      ),
    },
    {
      id: '5',
      onClick: () => {
        console.log('click 5');
        toggleSelect('5');
      },
      label: 'Item Five',
      icon: false,
      actions: (
        <div className="ml-s mr-xs pl-s border-left border-light">
          <Button className="mr-xs" size="mini" theme="tertiary" focusInset>
            A
          </Button>
          <Button size="mini" theme="tertiary" focusInset>
            B
          </Button>
        </div>
      ),
    },
    {
      id: '6',
      onClick: () => {
        console.log('click 6');
        toggleSelect('6');
      },
      label: 'Item Six',
      icon: false,
      selected: true,
      split: true,
      splitContent: (
        <div>
          <h5 className="border-bottom border-light m-0 mb-s">Title:</h5>
          <p>Some custom content/placeholder.</p>
        </div>
      ),
      actionsOnSelected: true,
      actions: (
        <div className="ml-s mr-xs pl-s border-left border-light">
          <ButtonGroup size="mini" theme="tertiary">
            <Button size="mini" theme="tertiary" focusInset>
              A
            </Button>
            <Button size="mini" theme="tertiary" focusInset>
              B
            </Button>
          </ButtonGroup>
        </div>
      ),
    },
    {
      id: '7',
      onClick: () => {
        console.log('click 7');
      },
      label: 'Item Seven',
      icon: 'search',
      items: [
        {
          id: '71',
          onClick: () => {
            console.log('click 71');
          },
          label: 'Item Seven.One',
        },
        {
          id: '72',
          onClick: () => {
            console.log('click 72');
          },
          label: 'Item Seven.Two',
        },
      ],
    },
    {
      id: '8',
      onClick: () => {
        console.log('click 8');
        toggleSelect('8');
      },
      label: 'Item Eight',
      icon: 'search',
      split: true,
      splitContent: <h5 className="border-bottom border-light m-0 mb-s">Title:</h5>,
      items: [
        {
          id: '81',
          onClick: () => {
            console.log('click 81');
          },
          label: 'Item Eight.One',
        },
        {
          id: '82',
          onClick: (data) => {
            console.log('click 82', data);
          },
          label: 'Item Eight.Two',
          split: true,
          items: [
            {
              id: '821',
              onClick: () => {
                console.log('click 821');
              },
              label: 'Item Eight.Two.One',
            },
            {
              id: '822',
              onClick: () => {
                console.log('click 822');
              },
              label: 'Item Eight.Two.Two',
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
    <div style={{ height: '850px', width: '250px' }}>
      <ButtonLists items={items} />
      <div>
        <pre>
          <code>{JSON.stringify(selectedOption)}</code>
        </pre>
      </div>
    </div>
  );
};
