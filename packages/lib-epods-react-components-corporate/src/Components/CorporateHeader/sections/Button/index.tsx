import { useStyletron } from '@epo/epods-react-components-neutral/src/Themes';
import React, { ForwardedRef, ReactNode, useContext, useEffect, useState } from 'react';
import { Button } from '../../../Button';
import { CorporateHeaderFunctionalContext } from '../../contexts/Functional';
import { CorporateHeaderStandardProps } from '../../types';
import CorporateHeaderHamburgerButton from '../../views/HamburgerButton';
import CorporateHeaderHideInMenuButtons from './HideInMenu';
import { hideButtonStyles, hideInMenuStyles, rootStyles, showButtonsStyles } from './styles';

export const CorporateHeaderButtonSection = React.forwardRef(
	(props: CorporateHeaderStandardProps, ref: ForwardedRef<HTMLElement>) => {
		const { children, className = '', overrides, ...rest } = props;
		const [css] = useStyletron();
		const context = useContext(CorporateHeaderFunctionalContext);
		const [shownButtons, setShownButtons] = useState<ReactNode[]>([]);
		const [hiddenButtons, setHiddenButtons] = useState<ReactNode[]>([]);

		if (!context) {
			throw new Error('CorporateHeaderButtonSection must be used within a CorporateHeader');
		}

		const { isOpened, setIsOpened } = context;

		useEffect(() => {
			const shown: ReactNode[] = [];
			const hidden: ReactNode[] = [];

			React.Children.toArray(children).forEach(child => {
				if (React.isValidElement(child)) {
					if (child.type === CorporateHeaderHideInMenuButtons) {
						hidden.push(...React.Children.toArray(child.props.children));
					} else {
						shown.push(child);
					}
				}
			});

			setShownButtons(shown);
			setHiddenButtons(hidden);

			console.log(shown);
			console.log(hidden);
		}, []);

		return (
			<>
				<div className={`${className} ${css({ ...rootStyles, ...overrides?.style })}`} {...rest} ref={ref}>
					<div className={css({ ...(isOpened && showButtonsStyles), ...(!isOpened && hideButtonStyles) })}>
						<Button theme="minimal" onlyIcon iconBefore="home" />
					</div>
					{shownButtons}
					<div className={css({ ...hideInMenuStyles })}>{hiddenButtons}</div>
					<CorporateHeaderHamburgerButton
						ariaLabel={'Open menu button'}
						opened={isOpened}
						onToggle={() => setIsOpened(lastState => !lastState)}
					/>
				</div>
			</>
		);
	},
);
