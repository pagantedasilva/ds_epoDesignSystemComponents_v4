import { useStyletron } from '@epo/epods-react-components-neutral/src/Themes';
import React, { createContext, ForwardedRef, useContext, useMemo, useState } from 'react';
import { Button } from '../Button';
import {
	rootInnerStyles,
	rootStyles,
	logoSectionRootStyles,
	buttonSectionRootStyles,
	tabSectionRootStyles,
	hideButtonStyles,
	showButtonsStyles,
	menuRootStyles,
	openedMenuRootStyles,
	closedMenuRootStyles,
} from './styles';
import { CorporateHeaderStandardProps } from './types';

const CorporateHeaderContext = createContext<{
	isOpened: boolean;
	setIsOpened: React.Dispatch<React.SetStateAction<boolean>>;
} | null>(null);

export const CorporateHeader = React.forwardRef(
	(props: CorporateHeaderStandardProps, ref: ForwardedRef<HTMLElement>) => {
		const { children, className = '', overrides, ...rest } = props;
		const [css] = useStyletron();
		const [isOpened, setIsOpened] = useState(false);

		const value = useMemo(() => ({ isOpened, setIsOpened }), [isOpened]);

		return (
			<div
				className={`CorporateHeaderRoot ${className} ${css({ ...rootStyles, ...overrides?.style })}`}
				{...rest}
				ref={ref}
			>
				<div
					className={`${css({
						...rootInnerStyles,
						...overrides?.style,
						// ...(isOpened && rootFlip),
					})}`}
				>
					<CorporateHeaderContext.Provider value={value}>{children}</CorporateHeaderContext.Provider>
				</div>
				<div
					className={css({ ...menuRootStyles, ...(isOpened ? openedMenuRootStyles : closedMenuRootStyles) })}
				>
					Opened menu
				</div>
			</div>
		);
	},
);

// const createCorporateHeaderSubcomponent = (styles: object) => {
// 	return React.forwardRef((props: CorporateHeaderStandardProps, ref: ForwardedRef<HTMLElement>) => {
// 		const { children, className = '', overrides, ...rest } = props;
// 		const [css] = useStyletron();

// 		return (
// 			<div className={`${className} ${css({ ...styles, ...overrides?.style })}`} {...rest} ref={ref}>
// 				{children}
// 			</div>
// 		);
// 	});
// };

export const CorporateHeaderLogoSection = React.forwardRef(
	(props: CorporateHeaderStandardProps, ref: ForwardedRef<HTMLElement>) => {
		const { children, className = '', overrides, ...rest } = props;
		const [css] = useStyletron();
		const context = useContext(CorporateHeaderContext);

		if (!context) {
			throw new Error('CorporateHeaderLogoSection must be used within a CorporateHeader');
		}

		const { isOpened, setIsOpened } = context;

		return (
			<div
				className={`${className} ${css({ ...logoSectionRootStyles, ...overrides?.style })}`}
				{...rest}
				ref={ref}
			>
				{children}
			</div>
		);
	},
);
export const CorporateHeaderTabSection = React.forwardRef(
	(props: CorporateHeaderStandardProps, ref: ForwardedRef<HTMLElement>) => {
		const { children, className = '', overrides, ...rest } = props;
		const [css] = useStyletron();
		const context = useContext(CorporateHeaderContext);

		if (!context) {
			throw new Error('CorporateHeaderTabSection must be used within a CorporateHeader');
		}

		const { setIsOpened } = context;

		return (
			<div
				className={`${className} ${css({ ...tabSectionRootStyles, ...overrides?.style })}`}
				{...rest}
				ref={ref}
			>
				{children}
			</div>
		);
	},
);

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
			<div
				className={`${className} ${css({ ...buttonSectionRootStyles, ...overrides?.style })}`}
				{...rest}
				ref={ref}
			>
				<div className={css({ ...(isOpened && showButtonsStyles), ...(!isOpened && hideButtonStyles) })}>
					<Button theme="minimal" onlyIcon iconBefore="home" />
				</div>
				{children}
				<button className={css({})} onClick={() => setIsOpened(lastState => !lastState)}>
					{isOpened ? 'opened' : 'closed'}
				</button>
			</div>
		);
	},
);
