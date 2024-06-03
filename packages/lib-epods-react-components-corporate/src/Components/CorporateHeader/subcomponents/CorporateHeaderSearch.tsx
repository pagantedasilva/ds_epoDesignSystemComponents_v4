import React, { ForwardedRef, useContext } from 'react';
import { CorporateHeaderStandardProps } from '../types';
import { Button } from '../../Button';
import { useStyletron } from '@epo/epods-react-components-neutral/src/Themes';

const rootStyles = {};

export const CorporateHeaderSearch = React.forwardRef(
	(props: CorporateHeaderStandardProps, ref: ForwardedRef<HTMLElement>) => {
		const { children, className = '', overrides, ...rest } = props;
		const [css] = useStyletron();
		// const context = useContext(CorporateHeaderContext);

		// if (!context) {
		// 	throw new Error('CorporateHeaderButtonSection must be used within a CorporateHeader');
		// }

		// const { setIsOpened } = context;

		return (
			<div className={`${className} ${css({ ...rootStyles, ...overrides?.style })}`} {...rest} ref={ref}>
				<Button theme="minimal" onlyIcon iconBefore="search" />
			</div>
		);
	},
);
