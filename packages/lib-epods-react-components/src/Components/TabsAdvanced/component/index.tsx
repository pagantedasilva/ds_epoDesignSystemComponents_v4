/* eslint-disable @typescript-eslint/no-use-before-define */
import React from 'react';
import TabsNext from './SessionTabs/TabsNext';

export const NewTabs = React.forwardRef((props: any, ref: any) => {
  return <TabsNext {...props} ref={ref} />;
});
