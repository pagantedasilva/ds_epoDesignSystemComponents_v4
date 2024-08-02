import React, { useState } from 'react';

import { FormControl } from '../../Form-control';
import { Button } from '../../Button';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { Textarea } from '../../Textarea';
import { useStyletron } from '../../../Themes';
import { Input } from '../../Input';
import { Implode } from '..';
import { Tag } from '../../Tag';

export default {
  title: 'Utils/Implode',
  component: Implode,
  argTypes: {},
  parameters: {
    actions: {
      //argTypesRegex: '^on.*',
      //handles: ['mouseover', 'click .btn'],
    },
    docs: {
      source: {
        type: 'code', // It shows all code of story not only the button definition
      },
      description: {
        component: '',
      },
    },
  },
};

export const Example = (args: any) => {
  const [css] = useStyletron();
  return (
    <Implode separator="AND" start="(" end=")" className="flex-wrap" listClassName="flex-wrap">
      <Tag
        className="ml-s"
        size={args.size}
        onClick={() => console.log('onClick event')}
        onActionClick={() => console.log(false)}
      >
        {'This is a tag 1'}
      </Tag>
      <Tag
        className="ml-s"
        size={args.size}
        onClick={() => console.log('onClick event')}
        onActionClick={() => console.log(false)}
      >
        {'This is a tag 1'}
      </Tag>
      <Tag
        className="ml-s"
        size={args.size}
        onClick={() => console.log('onClick event')}
        onActionClick={() => console.log(false)}
      >
        {'This is a tag 1'}
      </Tag>
    </Implode>
  );
};
