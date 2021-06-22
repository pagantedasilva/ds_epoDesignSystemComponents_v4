import React from 'react';
import { StatefulMenu } from 'baseui/menu';

import { IDummyProps } from './types';

export const View = (props: IDummyProps) => {
	const { items = [], ...rest } = props;
	return <StatefulMenu items={items} {...rest} />;
};
