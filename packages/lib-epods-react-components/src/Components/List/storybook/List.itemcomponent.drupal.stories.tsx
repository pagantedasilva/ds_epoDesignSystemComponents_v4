import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, Stories } from '@storybook/addon-docs/blocks';
import React, { MouseEvent, useState } from 'react';
import { List, BasicItem, SplitItem, SubListItem } from '../../List';
import { RadioGroup } from '../../Radio-group';
import { Radio } from '../../Radio';
import { Slider } from '../../Slider';
import { Theme, useStyletron } from '../../../Themes';
import { ArrowDirection, FocusManager } from '../../../Lib/FocusManager';
import { Button } from '../../Button';
import { FilterList } from '../../../Icons/FilterList';
export default {
  title: 'Drupal/Navigation/ListItem/ItemComponent',
  component: BasicItem,
  argTypes: {
    // -----------------------------------
    id: { table: { disable: true } },
    key: { table: { disable: true } },
    ref: { table: { disable: true } },
    className: { table: { disable: true } },
    'root-ref': { table: { disable: true } },
    'root-role': { table: { disable: true } },
    'root-tabindex': { table: { disable: true } },
    'root-props': { table: { disable: true } },
    name: { table: { disable: true } },
    tabIndex: { table: { disable: true } },
    'input-props': { table: { disable: true } },
  },
  parameters: {
    epo: 'drupal-playground',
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

export const Example = () => {
  return (
    <div style={{ height: '450px' }}>
      <div style={{ width: '250px' }}>
        <label className="text-semibold mx-s d-block mt-s">BasicItem</label>
        <BasicItem id="Individual item 01" label="Individual item 01" />
        <label className="text-semibold mx-s d-block mt-l">SplitItem</label>
        <SplitItem
          id="Individual item 02"
          label="Individual item 03"
          subItemContent={<PlaceholderComponent className="m-m w-auto" />}
          subItemPosition="rightTop"
        />
        <label className="text-semibold mx-s d-block mt-l">SubListItem</label>
        <SubListItem
          id="Individual item 03"
          label="Individual item 03"
          subListItemContent={<PlaceholderComponent className="m-m w-auto" />}
          subListItemPosition="rightTop"
        />
      </div>
    </div>
  );
};
