import React from 'react';

import { Tag } from '..';

export default {
  title: 'Information/Tag/Behaviours/Actions',
  component: Tag,
  argTypes: {},
};

const label = 'This is a tag';

const Actions = () => {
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

export { Actions };
