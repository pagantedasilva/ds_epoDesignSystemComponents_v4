/* eslint-disable @typescript-eslint/no-use-before-define */
import React from 'react';
import SessionTabs from './SessionTabs/SessionTabs';

export const NewTabs = React.forwardRef((props: any, ref: any) => {
	return <SessionTabs {...props} ref={ref} />;
});
