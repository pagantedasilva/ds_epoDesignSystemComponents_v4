import React from 'react';

import { Primary } from '@storybook/addon-docs';
import { Button, TButton } from '..';
import { FileDownload } from '@epo/epods-svg-icons/lib/Icons/FileDownload';
import { Fullscreen } from '@epo/epods-svg-icons/lib/Icons/Fullscreen';
import { Send } from '@epo/epods-svg-icons/lib/Icons/Send';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';

export default {
  title: 'Drupal/Basics/Button/Icons',
  component: Button,

  parameters: {
    epo: 'drupal-playground',
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
    },
  },
};

export const Icons = () => {
  return (
    <div style={{ height: '80px' }}>
      <Button className="mr-s" endEnhancer={<FileDownload size="small" />} theme="toggle">
        Download
      </Button>
      <Button className="mr-s" iconBefore="fullscrenn" theme="toggle" isSelected>
        Full screen
      </Button>
      <TButton
        tooltip={{
          content: 'Close',
          placement: 'bottomLeft',
        }}
        className="mr-s"
        iconBefore="close"
        aria-label="action_name"
        theme="secondary"
      />
      <TButton
        tooltip={{
          content: 'Send',
          placement: 'bottomLeft',
        }}
        className="mr-s"
        endEnhancer={<Send size="small" />}
        aria-label="action_name"
      />
    </div>
  );
};
