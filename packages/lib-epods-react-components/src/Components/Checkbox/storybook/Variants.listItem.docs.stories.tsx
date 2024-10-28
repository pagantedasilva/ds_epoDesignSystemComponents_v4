import React, { useState } from 'react';
import { useStyletron } from '../../../Themes';
import { FormControl, FormControlFieldset } from '../../Form-control';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { Checkbox } from '..';
import { Tooltip } from '../../Tooltip';

export default {
  title: 'Forms/Checkbox/Variants/List Item',
  component: Checkbox,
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

export const ListItem = () => {
  const [checkA, setCheckA] = useState(false);
  const [checkB, setCheckB] = useState(true);
  return (
    <div>
      <Checkbox
        aria-label="Checkbox label"
        data-attr="custom attr"
        checked={checkA}
        onChange={(e: any) => {
          setCheckA(e.target.checked);
        }}
        isListItem
        size="deafult"
      >
        Checkbox label
      </Checkbox>
      <Checkbox
        aria-label="Checkbox label"
        data-attr="custom attr"
        checked={checkB}
        onChange={(e: any) => {
          setCheckB(e.target.checked);
        }}
        isListItem
      >
        Checkbox label
      </Checkbox>
    </div>
  );
};
