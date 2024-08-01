import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, Stories } from '@storybook/addon-docs/blocks';
import React, { MouseEvent, useCallback, useState } from 'react';
import { ButtonLists } from '../';
import { Button } from '../../Button';
import { focusRingInset } from '../../../Themes/base/focusRing';
import { ButtonGroup } from '../../Button-group';
import { SplitButton } from '../../Split-button';
import { DropdownButton } from '../../Dropdown-button';
export default {
  title: 'Navigation/ListItem/Actions',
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

export const Actions = () => {
  const items = [
    {
      id: '1',
      onClick: () => {
        toggleSelect('1');
      },
      label: 'Item with actions',
      actions: (
        <div className="ml-s mr-xs pl-s border-left border-light d-flex">
          <Button size="mini" theme="tertiary" focusInset>
            A
          </Button>
        </div>
      ),
    },
    {
      id: '2',
      onClick: () => {
        toggleSelect('2');
      },
      label: 'Item with actions 2',
      actions: (
        <div className="ml-s mr-xs pl-s border-left border-light d-flex">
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
      id: '3',
      onClick: () => {
        toggleSelect('3');
      },
      label: 'Item with actions 3',
      actions: (
        <div className="ml-s mr-xs d-flex">
          <DropdownButton
            size="mini"
            theme="tertiary-phantom"
            buttonClassName="force-square-height-based"
            {...{
              focusInset: true,
            }}
            buttonOverrides={{ StartEnhancer: { style: { marginRight: '0' } } }}
            icon="more_vert"
            iconChevron={false}
            aria-label="edit"
            styleListContainer={{
              width: '150px',
            }}
            onItemSelect={(item: any) => console.log('selected item', item)}
            items={[{ label: 'Item one' }, { label: 'Item two' }, { label: 'Item three' }, { label: 'Item four' }]}
          />
        </div>
      ),
    },
    {
      id: '4',
      onClick: () => {
        toggleSelect('4');
      },
      label: 'Show actions when selected',
      actionsOnSelected: true,
      actions: (
        <div className="ml-s mr-xs pl-s border-left border-light">
          <Button className="mr-s" size="mini" theme="tertiary" focusInset>
            A
          </Button>
          <Button size="mini" theme="tertiary" focusInset>
            B
          </Button>
        </div>
      ),
    },
  ];

  const [selectedOption, setSelectedOption] = useState<string>();

  const toggleSelect = (id) => {
    setSelectedOption(id);
  };

  return (
    <div style={{ height: '850px', maxWidth: '250px' }}>
      <ButtonLists items={items} selectType="radio" />
      <hr />
      <p>
        <b>Clicked: </b> {selectedOption}
      </p>
    </div>
  );
};
