import React from 'react';
import { Accordion } from 'baseui/accordion';
import { IDummyProps } from './types';

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
	return <Accordion {...props} ref={ref} />;
});
