import React from 'react';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Tag, TagProps } from '..';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { argTypes } from './config/argTypes';

export default {
  title: 'Information/Tag',
  component: Tag,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
  },
};

export const PlaygroundLite = (args: TagProps) => {
  const [showTag, setShowTag] = React.useState(true);
  return (
    <div className="p-m b-m">
      {showTag && (
        <>
          <Tag
            {...args}
            size={args.size}
            onClick={() => console.log('onClick event')}
            onActionClick={() => setShowTag(false)}
          >
            {'This is a tag 1'}
          </Tag>
          <Tag
            {...args}
            size={args.size}
            onClick={() => console.log('onClick event')}
            onActionClick={() => setShowTag(false)}
          >
            {'This is a tag 2'}
          </Tag>
          <Tag
            {...args}
            size={args.size}
            onClick={() => console.log('onClick event')}
            onActionClick={() => setShowTag(false)}
          >
            {'This is a tag 3'}
          </Tag>
        </>
      )}
    </div>
  );
};
