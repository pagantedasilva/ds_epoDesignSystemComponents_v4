import { useStyletron } from '@epo/epods-react-components-neutral/src/Themes';
import React, { ForwardedRef, useContext } from 'react';
import { rootStyles } from './styles';
import { CorporateHeaderStandardProps } from '../../types';
import { CorporateHeaderContext } from '../..';
import { EpoLogo } from './assets/EpoLogo';
export const CorporateHeaderLogoSection = React.forwardRef(
	(props: CorporateHeaderStandardProps, ref: ForwardedRef<HTMLElement>) => {
		const { children, className = '', overrides, ...rest } = props;
		const [css] = useStyletron();
		const context = useContext(CorporateHeaderContext);

		if (!context) {
			throw new Error('CorporateHeaderLogoSection must be used within a CorporateHeader');
		}

		const { isOpened, setIsOpened, isScrolled } = context;

		return (
			<div className={`${className} ${css({ ...rootStyles, ...overrides?.style })}`} {...rest} ref={ref}>
				<div>
					<EpoLogo />
				</div>
			</div>
		);
	},
);
