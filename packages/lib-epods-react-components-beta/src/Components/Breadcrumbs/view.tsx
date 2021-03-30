import React from 'react';
import { Breadcrumbs } from 'baseui/breadcrumbs';
import { IDummyProps } from './types';
import { overrides as customOverrides } from './overrides';

export const View: React.FC<IDummyProps> = (props: IDummyProps) => {
	const { overrides, ...rest } = props;

	return <Breadcrumbs overrides={customOverrides(props)} {...rest} />;
};
