/* eslint-disable @typescript-eslint/no-use-before-define */
import React from 'react';
import TabsNext from './SessionTabs/SessionTabs';

export const NewTabs = React.forwardRef((props: any, ref: any) => {
	return <TabsNext {...props} ref={ref} />;
});
