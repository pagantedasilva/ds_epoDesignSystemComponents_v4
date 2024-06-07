import { useStyletron } from '@epo/epods-react-components-neutral/src/Themes';
import React, { createContext, ForwardedRef, useContext, useEffect, useMemo, useState, ReactNode } from 'react';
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
import { CorporateHeaderStandardProps, CorporateHeaderNavigationItemProps } from './types';
import { CorporateHeaderMenu } from './logics/Menu';
import CorporateHeaderNavigationItemTab from './logics/NavigationItemTab';

export const CorporateHeaderContext = createContext<{
	isOpened: boolean;
	setIsOpened: React.Dispatch<React.SetStateAction<boolean>>;
	selectedMenu: number;
	setSelectedMenu: React.Dispatch<React.SetStateAction<number>>;
	selectedItemProps?: CorporateHeaderNavigationItemProps | null;
	setSelectedItemProps: React.Dispatch<React.SetStateAction<CorporateHeaderNavigationItemProps | null>>;
	level1Items?: CorporateHeaderNavigationItemProps;
	setLevel1Items: React.Dispatch<React.SetStateAction<CorporateHeaderNavigationItemProps>>;
	selectedLevel1Props?: CorporateHeaderNavigationItemProps;
	setSelectedLevel1Props: React.Dispatch<React.SetStateAction<CorporateHeaderNavigationItemProps>>;
	selectedLevel2Props?: CorporateHeaderNavigationItemProps;
	setSelectedLevel2Props: React.Dispatch<React.SetStateAction<CorporateHeaderNavigationItemProps>>;
} | null>(null);

export const CorporateHeader = React.forwardRef(
	(props: CorporateHeaderStandardProps, ref: ForwardedRef<HTMLElement>) => {
		const { children, className = '', overrides, ...rest } = props;
		const [css] = useStyletron();
		const [isOpened, setIsOpened] = useState(true);
		const [selectedMenu, setSelectedMenu] = useState(0);
		const [selectedItemProps, setSelectedItemProps] = useState<ReactNode | null>(null);
		const [level1Items, setLevel1Items] = useState<CorporateHeaderNavigationItemProps>([]);
		const [selectedLevel1Props, setSelectedLevel1Props] = useState<CorporateHeaderNavigationItemProps>([]);
		const [selectedLevel2Props, setSelectedLevel2Props] = useState<CorporateHeaderNavigationItemProps>([]);

		const value = useMemo(
			() => ({
				isOpened,
				setIsOpened,
				selectedMenu,
				setSelectedMenu,
				selectedItemProps,
				setSelectedItemProps,
				level1Items,
				setLevel1Items,
				selectedLevel1Props,
				setSelectedLevel1Props,
				selectedLevel2Props,
				setSelectedLevel2Props,
			}),
			[isOpened, selectedMenu, selectedItemProps, level1Items, selectedLevel1Props, selectedLevel2Props],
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
		}, [children, context]);

		return (
			<div
				className={`${className} ${css({ ...tabSectionRootStyles, ...overrides?.style })}`}
				{...rest}
				ref={ref}
			>
				<div>
					{React.Children.map(children, child => {
						if (React.isValidElement<CorporateHeaderNavigationItemProps>(child)) {
							return <CorporateHeaderNavigationItemTab originalProps={child.props} />;
						}
						return child;
					})}
				</div>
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
