import React, { ForwardedRef } from 'react';
import { StyleObject } from 'styletron-react';
import { useStyletron } from '@epo/epods-react-components-neutral/src/Themes';

export type CardSubcomponentProps = {
	children?: React.ReactNode;
	overrides?: {
		style?: StyleObject;
	};
} & React.ComponentPropsWithRef<any>;

export const createCardSubcomponent = (styles: object, elementType = 'div') => {
	return React.forwardRef((props: CardSubcomponentProps, ref: ForwardedRef<HTMLElement>) => {
		const { children, className = '', overrides, ...rest } = props;
		const [css] = useStyletron();
		const Element = elementType;

		return (
			<Element className={`${css({ ...styles, ...overrides?.style })} ${className || ''} `} {...rest} ref={ref}>
				{children}
			</Element>
		);
	});
};
