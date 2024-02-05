/* eslint-disable @typescript-eslint/no-use-before-define */
import React from 'react';
import PanelResizer from './PanelResizer/PanelResizer';

export const NewTabs = React.forwardRef((props: any, ref: any) => {
	return <PanelResizer {...props} ref={ref} />;
});
