import React from 'react';
import { Tag, TagProps } from '..';
import { argTypes } from './config/argTypes';

export default {
  title: 'Information/Tag',
  component: Tag,
  argTypes: argTypes,
};

const PlaygroundLite = (args: TagProps) => {
  const [showTag, setShowTag] = React.useState(true);
  return (
    <div className="p-m b-m">
      {showTag && (
        <>
          <Tag {...args} onClick={() => console.log('onClick event')} onActionClick={() => setShowTag(false)}>
            {'This is a tag 1'}
          </Tag>
          <Tag {...args} onClick={() => console.log('onClick event')} onActionClick={() => setShowTag(false)}>
            {'This is a tag 2'}
          </Tag>
          <Tag {...args} onClick={() => console.log('onClick event')} onActionClick={() => setShowTag(false)}>
            {'This is a tag 3'}
          </Tag>
        </>
      )}
    </div>
  );
};

export { PlaygroundLite };
