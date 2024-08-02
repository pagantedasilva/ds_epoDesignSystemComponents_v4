import { Tab as BasTab } from '@epo/epods-react-components/src/Components/Tab';
import React from 'react';
import { TabProps } from './types';

export const Tab = React.forwardRef((props: TabProps, ref: any) => {
  return <BasTab {...props} ref={ref} />;
});
