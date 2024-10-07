/* eslint-disable @typescript-eslint/no-use-before-define */
import React from 'react';
import TabsAdvanced from './TabsAdvanced/TabsAdvanced';

export const NewTabs = React.forwardRef((props: any, ref: any) => {
  return <TabsAdvanced {...props} ref={ref} />;
});
