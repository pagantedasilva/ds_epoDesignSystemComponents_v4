import React from 'react';
import { FileDownload } from '../../../../../lib-epods-react-components/src/Icons/FileDownload';
import { Fullscreen } from '../../../../../lib-epods-react-components/src/Icons/Fullscreen';
import { Send } from '../../../../../lib-epods-react-components/src/Icons/Send';
import { Button, TButton } from '..';
import { Tooltip } from '@epo/epods-react-components/src/Components/Tooltip';

export default {
  title: 'Basics/Button/ThemeAndLayout/Icons',
  component: Button,
  args: {
    story: 'dev', // STORYBOOK :: SEARCH AND REPLACE
  },
};

export const Icons = () => {
  return (
    <div style={{ height: '80px' }}>
      <Button className="mr-s" iconAfter="file_download">
        Download
      </Button>
      <Button className="mr-s" iconBefore="fullscreen">
        Full screen
      </Button>
      <Tooltip
        {...{
          content: 'Close',
          placement: 'bottomLeft',
        }}
      >
        <Button className="mr-s" iconBefore="close" aria-label="action_name" onlyIcon />
      </Tooltip>
      <Tooltip
        {...{
          content: 'Close',
          placement: 'bottomLeft',
        }}
      >
        <Button iconAfter="send" aria-label="action_name" onlyIcon />
      </Tooltip>
    </div>
  );
};
