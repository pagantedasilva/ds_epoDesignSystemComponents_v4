import React from 'react';

import { IDummyProps } from './types';
import { View } from './view';

export const DataTable = React.forwardRef((props: IDummyProps, ref: any) => {
	return (
		<div ref={ref}>
			<View {...props}></View>
		</div>
	);
});
