import React from 'react';
import { Radio } from 'baseui/radio';
import { IDummyProps } from './types';
import { overrides } from './overrides';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { useStyletron } from '../../Themes';

export const View = (props: IDummyProps) => {
	const HTMLAttrs = getHTMLAttributes(props);
    const [css, theme] = useStyletron();

	return (<div className={props.className + ' ' + css({maxWidth: '100%'})}>
		<Radio
			{...props}
			overrides={overrides(props, HTMLAttrs.dataProps, HTMLAttrs.ariaProps)}
		/></div>);
};
