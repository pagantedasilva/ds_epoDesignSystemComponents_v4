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
  title: 'Information/Tag/Behaviours/Actions',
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
