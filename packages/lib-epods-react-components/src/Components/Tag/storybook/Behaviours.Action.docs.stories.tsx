import React from 'react';
import { Tag } from './TagDoc';
import { Tag as _Tag } from '..';

export default {
  title: 'Information/Tag/Behaviours/Actions',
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

export const Actions = () => {
  const [showTag, setShowTag] = React.useState(true);
  return (
    <div>
      {showTag && (
        <Tag onClick={() => console.log('onClick event')} onActionClick={() => setShowTag(false)}>
          {label}
        </Tag>
      )}

      <Tag closeable={false} onClick={() => console.log('onClick event')}>
        {label}
      </Tag>
    </div>
  );
};
