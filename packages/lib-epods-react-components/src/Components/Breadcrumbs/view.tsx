import React from 'react';
import { Breadcrumbs } from 'baseui/breadcrumbs';
import { IDummyProps } from './types';
import { overrides as customOverrides } from './overrides';
import { mergeOverrides } from 'baseui';

export const View: React.FC<IDummyProps> = (props: IDummyProps) => {
	const { overrides, rootref, ...rest } = props;

	return (
		<Breadcrumbs
			ref={rootref}
			overrides={overrides ? mergeOverrides(customOverrides(props), overrides as any) : customOverrides(props)}
			{...rest}
		/>
	);
};
