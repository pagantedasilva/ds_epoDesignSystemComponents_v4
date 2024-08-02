import { Tabs as BaseTabs } from '@epo/epods-react-components/src/Components/Tabs';
import React from 'react';
import { TabsProps } from './types';

export const Tabs = React.forwardRef((props: TabsProps, ref) => {
  const { children, id, ...rest } = props;

  return (
    <>
      <BaseTabs {...rest} id={id} ref={ref}>
        {children}
      </BaseTabs>
    </>
  );
});
