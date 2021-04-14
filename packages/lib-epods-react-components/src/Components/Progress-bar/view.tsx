import React from 'react';
import { ProgressBar } from 'baseui/progress-bar';
import { IDummyProps } from './types';
import { overrides as customOverrides } from './overrides';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';

export const View = (props: IDummyProps) => {
	const { overrides, ...rest } = props;
	const HTMLAttrs = getHTMLAttributes(props);
	const showLabel = props.showLabel && props.size != 'large';
	HTMLAttrs.ariaProps['aria-label'] = HTMLAttrs.ariaProps['aria-label']
		? HTMLAttrs.ariaProps['aria-label']
		: 'Progress bar';
	return <ProgressBar {...rest} showLabel={showLabel} overrides={customOverrides(props, HTMLAttrs) as any} />;
};
