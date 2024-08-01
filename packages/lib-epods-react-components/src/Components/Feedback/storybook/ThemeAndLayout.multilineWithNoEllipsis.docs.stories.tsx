import React from 'react';

import { Primary } from '@storybook/addon-docs';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';

import { Feedback } from '..';

export default {
  title: 'Overlays/Feedback/Theme and layout/Multiline With No Ellipsis',
  component: Feedback,
  parameters: {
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

export const MultilineWithNoEllipsis = () => (
  <div>
    <Feedback
      link={{ text: `Undo`, url: 'javascript:void(0)' }}
      noEllipsis
      multiline
      overrides={{
        Body: {
          style: {
            fontSize: '8px',
          },
        },
      }}
      text={
        'Max text length: 150 characters (includes title, message and link text). If text length is more than 150 characters, we will show it with ellipsis. Lorem Ipsum is simply dummy text of the printing and typesetting industry. Max text length: 150 characters (includes title, message and link text). If text length is more than 150 characters, we will show it with ellipsis. Lorem Ipsum is simply dummy text of the printing and typesetting industry.'
      }
      className="w-100"
    />
  </div>
);
