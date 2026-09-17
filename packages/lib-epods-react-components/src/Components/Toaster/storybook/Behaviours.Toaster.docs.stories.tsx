import React from 'react';

import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Button } from '../../Button';
import { feedbackOverrides, FeedbackProps, toaster, ToasterContainer } from '../../Feedback';
import { Feedback } from '../../Feedback/storybook/FeedbackDoc';

const themeAndLayoutCategory = 'Theming and layout';

export default {
  title: 'Experimental/Toaster Demo',
  component: Feedback,
  argTypes: {
    kind: { table: { category: themeAndLayoutCategory } },
    closeable: { table: { category: themeAndLayoutCategory } },
    autoHideDuration: { table: { category: themeAndLayoutCategory } },
    displayTitleOnTooltip: { table: { category: themeAndLayoutCategory } },
    noEllipsis: { table: { category: themeAndLayoutCategory } },
    multiline: { table: { category: themeAndLayoutCategory } },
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
      description: {
        component: '',
      },
    },
  },
};

export const ToasterDemo = ({ ...args }: FeedbackProps) => {
  const [toastKey, setToastKey] = React.useState<React.Key | null | undefined>(null);

  const showToast = () => {
    const key = toaster.show('This is the message.', {
      onClose: () => {
        toaster.clear(toastKey);
        setToastKey(null);
      },
      overrides: feedbackOverrides(args, '', { Body: { style: { marginBottom: '16px' } } }),
    });

    setToastKey(key ?? null);
  };

  return (
    <>
      <ToasterContainer />
      <Button onClick={showToast}>Notification</Button>
    </>
  );
};
