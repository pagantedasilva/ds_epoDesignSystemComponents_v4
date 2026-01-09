import React from 'react';
import { ToastOverrides } from 'baseui/toast';
import { closeIconStyles, notificationBodyStyles } from './styles';
import { IconButton } from '../IconButton';
import { useStyletron } from 'styletron-react';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import { linkContentStyle, linkStyle } from '../Link/styles';

export const overrides = (): ToastOverrides => {
  const [css] = useStyletron();

  return {
    Body: {
      style: notificationBodyStyles,
    },
    CloseIcon: {
      component: (props) => (
        <div className={css(closeIconStyles)}>
          <IconButton
            icon={<MIcon size="var(--epods--notification-closeIcon-size)" icon="close" />}
            theme="minimal"
            shape="rounded"
            {...props}
          />
        </div>
      ),
    },
    InnerContainer: {
      style: {
        width: 'var(--epods--notification-width)',
      },
    },
  };
};

export const internalOverrides = ({ stylesOverrides, css, type, iconProps, customIcon }) => ({
  iconProps: { size: 'var(--epods--notification-icon-size)', ...(type === 'error' && { icon: 'error' }), ...iconProps },
  styleOverrides: stylesOverrides,
  linkProps: {
    className: css({ ...linkStyle, ...linkContentStyle }),
  },
  ...(customIcon && { customIcon }),
});
