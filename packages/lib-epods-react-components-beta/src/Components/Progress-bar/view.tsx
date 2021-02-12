import React from 'react';
import { ProgressBar } from 'baseui/progress-bar';
import { IDummyProps } from './types';
import { overrides as customOverrides } from './overrides';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';

type EpoType = IDummyProps;

export const View = (props: EpoType) => {
	const { overrides, ...rest } = props;
	const HTMLAttrs = getHTMLAttributes(props)
	HTMLAttrs.ariaProps['aria-label'] = HTMLAttrs.ariaProps['aria-label'] 
		? HTMLAttrs.ariaProps['aria-label'] 
		: 'Progress bar'
	return (
		<ProgressBar
			{...rest}
			overrides={customOverrides(props, HTMLAttrs) as any}
		/>
	);
};
