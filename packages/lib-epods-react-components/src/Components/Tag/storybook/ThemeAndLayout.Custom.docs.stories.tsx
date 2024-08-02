import React from 'react';

import { IPropTypes, Tag } from './TagDoc';
import { ColorPalette } from '../../../Themes/base/colorPalette';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Textarea } from '../../Textarea';
import { Button } from '../../Button';
import { Tag as _Tag } from '..';
import { useStyletron } from '../../../Themes';
import { FormControl } from '../../Form-control';

export default {
  title: 'Information/Tag/Theme and layout/Custom',
  component: Tag,
  argTypes: {},
  parameters: {
    docs: {
      source: {
        type: 'code',
      },
      description: {
        component: 'A tag contains concise text representing categories.',
      },
    },
  },
};

const label = 'This is a tag';

export const Custom = (args: IPropTypes) => {
  return (
    <>
      <Tag
        onClick={() => console.log('onClick event')}
        onActionClick={() => console.log('onActionClick event')}
        customColor={ColorPalette.green50}
        hoverColor={ColorPalette.green100}
        activeColor={ColorPalette.green200}
      >
        {label}
      </Tag>
    </>
  );
};
