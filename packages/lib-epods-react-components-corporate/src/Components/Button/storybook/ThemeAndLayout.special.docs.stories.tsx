import React from 'react';
import { Button } from '..';
import { Tooltip } from '@epo/epods-react-components/lib/Components/Tooltip';
import { Badge } from '../../Badge';

export default {
  title: 'Basics/Button/ThemeAndLayout/Like',
  component: Button,
  args: {
    story: 'dev', // STORYBOOK :: SEARCH AND REPLACE
  },
};

export const Like = () => {
  return (
    <div style={{ height: '80px' }}>
      <Tooltip content="4 likes">
        <Button iconBefore="thumb_up" aria-label="Like, 4 likes" theme="secondary">
          Like<Badge className="ml-s">4</Badge>
        </Button>
      </Tooltip>
    </div>
  );
};
