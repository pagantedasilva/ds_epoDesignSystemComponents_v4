import { Tab as BaseTab } from '@epo/epods-react-components/lib/Components/Tab';
import React, { forwardRef } from 'react';
import { ChipTabProps, TabProps } from './types';

export const Tab = forwardRef<HTMLDivElement, TabProps>((props, ref) => <BaseTab {...props} ref={ref} />);

export const ChipTab = forwardRef<HTMLDivElement, ChipTabProps>((props, ref) => {
  return <div ref={ref} {...props} />;
});
