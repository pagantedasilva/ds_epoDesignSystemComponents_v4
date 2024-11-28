import React from 'react';
import { Button } from '..';
import { Tooltip } from '@epo/epods-react-components/lib/Components/Tooltip';
import { CorporateBadge } from '../../CorporateBadge';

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
        <Button iconBefore="thumb_up" aria-label="action_name" theme="secondary">
          Like<CorporateBadge className="ml-s">4</CorporateBadge>
        </Button>
      </Tooltip>
    </div>
  );
};
