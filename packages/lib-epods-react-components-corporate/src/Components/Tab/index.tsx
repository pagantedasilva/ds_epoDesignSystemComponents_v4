import { Tab as BaseTab } from '@epo/epods-react-components/lib/Components/Tab';
import React from 'react';
import { TabProps } from './types';

export const Tab = React.forwardRef((props: TabProps, ref: any) => {
  return <BaseTab {...props} ref={ref} />;
});
