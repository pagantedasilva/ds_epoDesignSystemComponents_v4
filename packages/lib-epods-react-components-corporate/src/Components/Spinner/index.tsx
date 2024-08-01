import React from 'react';

import { Spinner as BaseSpinner } from '@epo/epods-react-components/src/Components/Spinner';
import { themeMap } from './styles';
import { SpinnerProps } from './types';

export const Spinner = React.forwardRef((props: SpinnerProps, ref) => {
  const { children, theme, ...rest } = props;

  return (
    <BaseSpinner
      {...rest}
      ref={ref}
      customTrackColor={themeMap[theme as keyof typeof themeMap] ?? 'var(--epods--color-corporate-primary-blue-40)'}
    />
  );
});
