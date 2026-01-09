import React from 'react';

import { NotificationProps } from './types';
import { overrides as customOverrides, internalOverrides } from './overrides';
import { themeMap } from './helpers/notificationHelpers';
import { mergeOverrides } from 'baseui';
import { Notification as BaseNotification } from '@epo/epods-react-components/lib/Components/Notification';
import { stylesOverrides } from './styles';
import { useStyletron } from 'styletron-react';

export const Notification = React.forwardRef((props: NotificationProps, ref) => {
  const { type = 'message', overrides, iconProps, customIcon } = props;
  const [css] = useStyletron();

  return (
    <BaseNotification
      {...props}
      overrides={overrides ? mergeOverrides(customOverrides(), overrides) : customOverrides()}
      ref={ref}
      theme={themeMap[type]}
      __internal={internalOverrides({ stylesOverrides, css, type, iconProps, customIcon })}
    />
  );
});
