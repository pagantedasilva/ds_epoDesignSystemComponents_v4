import { useStyletron } from '@epo/epods-react-components-neutral/src/Themes';
import React, { ForwardedRef } from 'react';
import { Button } from '../../Button';
import { CorporateHeaderStandardProps } from '../types';

const rootStyles = {};

export const CorporateHeaderSearch = React.forwardRef(
	(props: CorporateHeaderStandardProps, ref: ForwardedRef<HTMLElement>) => {
		const { children, className = '', overrides, ...rest } = props;
		const [css] = useStyletron();

		return (
			<div className={`${className} ${css({ ...rootStyles, ...overrides?.style })}`} {...rest} ref={ref}>
				<Button theme="minimal" onlyIcon iconBefore="search" />
			</div>
		);
	},
);
