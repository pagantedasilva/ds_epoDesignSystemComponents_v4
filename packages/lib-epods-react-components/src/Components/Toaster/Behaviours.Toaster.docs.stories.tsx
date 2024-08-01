import React, { useState } from 'react';

import { Feedback, IPropTypes } from '../Feedback/storybook/FeedbackDoc';
import { getStorybookBaseTableConfig } from '../../Utilities/types/SharedProps';
import { Button } from '../Button';
import { Feedback as _Feedback, FeedbackProps } from '../Feedback';
import { toaster, ToasterContainer, feedbackOverrides } from '../Feedback';

export default {
  title: 'Experimental/Toaster Demo',
  component: Feedback,
  argTypes: {
    kind: { table: { category: 'Theming and layout' } },
    closeable: { table: { category: 'Theming and layout' } },
    autoHideDuration: { table: { category: 'Theming and layout' } },
    displayTitleOnTooltip: { table: { category: 'Theming and layout' } },
    noEllipsis: { table: { category: 'Theming and layout' } },
    multiline: { table: { category: 'Theming and layout' } },
    title: { table: { category: 'Content' } },
    text: { table: { category: 'Content' } },
    externalLink: { table: { category: 'Content' } },
    link: { table: { category: 'Content' } },
    children: { table: { category: 'Content' } },
    onClose: { table: { category: 'Events' }, action: 'onClose' },
    onBlur: { table: { category: 'Events' }, action: 'onBlur' },
    onFocus: { table: { category: 'Events' }, action: 'onFocus' },
    onMouseEnter: { table: { category: 'Events' }, action: 'onMouseEnter' },
    onMouseLeave: { table: { category: 'Events' }, action: 'onMouseLeave' },
    ...getStorybookBaseTableConfig,
    key: { table: { category: 'React attributes' } },
  },
  parameters: {
    docs: {
      source: {
        type: 'code', // It shows all code of story not only the button definition
      },
      description: {
        component: '',
      },
    },
  },
};

export const ToasterDemo = ({ ...args }: FeedbackProps) => {
  type INullableReactText = React.ReactText | null;
  const [toastKey, setToastKey] = React.useState<INullableReactText>(null);

  const showToast = () => {
    /* if (toastKey) {
			toaster.clear(toastKey);
			setToastKey(null);
		} else { */
    setToastKey(
      toaster.show('This is the message.', {
        onClose: () => {
          toaster.clear(toastKey);
          setToastKey(null);
        },
        overrides: feedbackOverrides(args, null, { Body: { style: { marginBottom: '16px' } } }),
      })
    );
    /* } */
  };

  return (
    <>
      <ToasterContainer />
      <Button onClick={showToast}>Notification</Button>
    </>
  );
};
