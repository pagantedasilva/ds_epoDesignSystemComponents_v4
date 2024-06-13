import { useStyletron } from '@epo/epods-react-components-neutral/src/Themes';
import React, { ForwardedRef, useContext } from 'react';
import { Button } from 'src/Components/Button';
import { CorporateHeaderContext } from '../..';
import { CorporateHeaderStandardProps } from '../../types';
import CorporateHeaderHamburgerButton from '../../views/HamburgerButton';
import { hideButtonStyles, rootStyles, showButtonsStyles } from './styles';

export const CorporateHeaderButtonSection = React.forwardRef(
	(props: CorporateHeaderStandardProps, ref: ForwardedRef<HTMLElement>) => {
		const { children, className = '', overrides, ...rest } = props;
		const [css] = useStyletron();
		const context = useContext(CorporateHeaderContext);

		if (!context) {
			throw new Error('CorporateHeaderButtonSection must be used within a CorporateHeader');
		}

		const { isOpened, setIsOpened } = context;

		return (
			<div className={`${className} ${css({ ...rootStyles, ...overrides?.style })}`} {...rest} ref={ref}>
				<div className={css({ ...(isOpened && showButtonsStyles), ...(!isOpened && hideButtonStyles) })}>
					<Button theme="minimal" onlyIcon iconBefore="home" />
				</div>
				{children}
				<CorporateHeaderHamburgerButton
					ariaLabel={'Open menu button'}
					opened={isOpened}
					onToggle={() => setIsOpened(lastState => !lastState)}
				/>
			</div>
		);
	},
);
