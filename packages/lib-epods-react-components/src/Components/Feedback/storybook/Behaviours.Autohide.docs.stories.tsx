import React from 'react';

import { Primary } from '@storybook/addon-docs/blocks';
import { playgroundStyles, PlaceholderComponent } from '../../../Utilities/utils/Storybook/Customs';

import { Feedback, FeedbackProps } from '..';

export default {
  title: 'Overlays/Feedback/Behaviours/Autohide',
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

const feedbackLongText = 'Here is a clear explanation of the message props: autohide duration= 10000';
export const Autohide = ({ ...args }: FeedbackProps) => (
  <>
    <Feedback text={feedbackLongText} autoHideDuration={10000} kind="info" className="w-100" />
  </>
);
