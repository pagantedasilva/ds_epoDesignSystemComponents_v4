import React from 'react';

import { Tag } from './TagDoc';
import { Tag as _Tag } from '..';

export default {
  title: 'Information/Tag/Theme and layout/Themes',
  component: Tag,
  argTypes: {},
  parameters: {
    docs: {
      description: {
        component: 'A tag contains concise text representing categories.',
      },
    },
  },
};

const label = 'This is a tag';

export const Themes = () => {
  return (
    <>
      <Tag
        onClick={() => console.log('onClick event')}
        onActionClick={() => console.log('onActionClick event')}
        theme="indigo"
      >
        {'indigo'}
      </Tag>
      <Tag
        onClick={() => console.log('onClick event')}
        onActionClick={() => console.log('onActionClick event')}
        theme="cyan"
      >
        {'cyan'}
      </Tag>
      <Tag
        onClick={() => console.log('onClick event')}
        onActionClick={() => console.log('onActionClick event')}
        theme="blue-grey"
      >
        {'blue-grey'}
      </Tag>
      <Tag
        onClick={() => console.log('onClick event')}
        onActionClick={() => console.log('onActionClick event')}
        theme="outline"
      >
        {'outline'}
      </Tag>
      <br />
      <br />
      <Tag
        onClick={() => console.log('onClick event')}
        onActionClick={() => console.log('onActionClick event')}
        disabled
        theme="indigo"
      >
        {'indigo'}
      </Tag>
      <Tag
        onClick={() => console.log('onClick event')}
        onActionClick={() => console.log('onActionClick event')}
        disabled
        theme="cyan"
      >
        {'cyan'}
      </Tag>
      <Tag
        onClick={() => console.log('onClick event')}
        onActionClick={() => console.log('onActionClick event')}
        disabled
        theme="blue-grey"
      >
        {'blue-grey'}
      </Tag>
      <Tag
        onClick={() => console.log('onClick event')}
        onActionClick={() => console.log('onActionClick event')}
        disabled
        theme="outline"
      >
        {'outline'}
      </Tag>
    </>
  );
};
