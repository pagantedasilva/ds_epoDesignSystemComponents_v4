import { useStyletron } from '@epo/epods-react-components-neutral/src/Themes';
import React, { createContext, ForwardedRef, useContext, useEffect, useMemo, useState } from 'react';
import { Button } from '../Button';
import {
	buttonSectionRootStyles,
	hideButtonStyles,
	logoSectionRootStyles,
	rootInnerStyles,
	rootStyles,
	rootWrapperStyles,
	showButtonsStyles,
	tabSectionRootStyles,
} from './styles';
import CorporateHeaderHamburgerButton from './views/HamburgerButton';
import { CorporateHeaderStandardProps } from './types';
import { CorporateHeaderMenu } from './logics/Menu';

export const CorporateHeaderContext = createContext<{
	isOpened: boolean;
	setIsOpened: React.Dispatch<React.SetStateAction<boolean>>;
	level1Items?: Array<React.ForwardedRef<HTMLElement>>;
	setLevel1Items: React.Dispatch<React.SetStateAction<Array<React.ForwardedRef<HTMLElement>>>>;
	level2Items?: Array<React.ForwardedRef<HTMLElement>>;
	setLevel2Items: React.Dispatch<React.SetStateAction<Array<React.ForwardedRef<HTMLElement>>>>;
	level3Items?: Array<React.ForwardedRef<HTMLElement>>;
	setLevel3Items: React.Dispatch<React.SetStateAction<Array<React.ForwardedRef<HTMLElement>>>>;
} | null>(null);

export const CorporateHeader = React.forwardRef(
	(props: CorporateHeaderStandardProps, ref: ForwardedRef<HTMLElement>) => {
		const { children, className = '', overrides, ...rest } = props;
		const [css] = useStyletron();
		const [isOpened, setIsOpened] = useState(true);
		const [level1Items, setLevel1Items] = useState<Array<React.ForwardedRef<HTMLElement>>>([]);
		const [level2Items, setLevel2Items] = useState<Array<React.ForwardedRef<HTMLElement>>>([]);
		const [level3Items, setLevel3Items] = useState<Array<React.ForwardedRef<HTMLElement>>>([]);

		const value = useMemo(
			() => ({
				isOpened,
				setIsOpened,
				level1Items,
				setLevel1Items,
				level2Items,
				setLevel2Items,
				level3Items,
				setLevel3Items,
			}),
			[isOpened, level1Items, level2Items, level3Items],
		);

		return (
			<div
				className={`${className} ${css({
					...rootStyles,
					...overrides?.style,
				})}`}
				{...rest}
				ref={ref}
			>
				<CorporateHeaderContext.Provider value={value}>
					<div className={css({ ...rootWrapperStyles })}></div>
					<div
						className={`${css({
							...rootInnerStyles,
							...overrides?.style,
						})}`}
					>
						{children}
					</div>
					<CorporateHeaderMenu />
				</CorporateHeaderContext.Provider>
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

		useEffect(() => {
			context.setLevel1Items(children);
		}, []);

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
				<CorporateHeaderHamburgerButton
					ariaLabel={'Open menu button'}
					opened={isOpened}
					onToggle={() => setIsOpened(lastState => !lastState)}
				/>
			</div>
		);
	},
);
