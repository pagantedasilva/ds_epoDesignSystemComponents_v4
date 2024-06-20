import { useStyletron } from '@epo/epods-react-components-neutral/src/Themes';
import React, { ForwardedRef, useContext } from 'react';
import { CorporateHeaderFunctionalContext } from '../../contexts/Functional';
import { CorporateHeaderMDBreakpoint } from '../../styles';
import { CorporateHeaderStandardProps } from '../../types';
import { EpoLogo } from './assets/EpoLogo';
import { EpoLogoText } from './assets/EpoLogoText';
import { rootStyles, titleStyles } from './styles';

export const CorporateHeaderLogoSection = React.forwardRef(
	(props: CorporateHeaderStandardProps, ref: ForwardedRef<HTMLElement>) => {
		const { children, value, className = '', overrides, ...rest } = props;
		const [css] = useStyletron();
		const context = useContext(CorporateHeaderFunctionalContext);

		if (!context) {
			throw new Error('CorporateHeaderLogoSection must be used within a CorporateHeader');
		}

		const { isOpened, isScrolled } = context;

		const leftLogoSize = () => {
			if (isScrolled && !isOpened) {
				return {
					transition: 'var(--epods-corporateheader-transition-time)',
					width: '52px',
					height: '52px',
					[CorporateHeaderMDBreakpoint]: {
						width: '74px',
						height: '74px',
					},
				};
			} else {
				return {
					transition: 'var(--epods-corporateheader-transition-time)',
					width: '74px',
					height: '74px',
				};
			}
		};

		const rightLogoSize = () => {
			if (isScrolled && !isOpened) {
				return {
					width: '0',
					height: '0',
					transition: 'var(--epods-corporateheader-transition-time)',
					[CorporateHeaderMDBreakpoint]: {
						display: 'block',
						width: '74px',
						height: '74px',
					},
				};
			} else {
				return {
					transition: 'var(--epods-corporateheader-transition-time)',
					width: '74px',
					height: '74px',
				};
			}
		};

		return (
			<div className={`${className} ${css({ ...rootStyles, ...overrides?.style })}`} {...rest} ref={ref}>
				{!children && (
					<div className={css({ display: 'flex' })}>
						<EpoLogo className={css({ ...leftLogoSize() })} />
						<EpoLogoText className={css({ ...rightLogoSize() })} />
					</div>
				)}
				{children && children}
				<div className={css({ ...titleStyles })}>{value}</div>
			</div>
		);
	},
);
