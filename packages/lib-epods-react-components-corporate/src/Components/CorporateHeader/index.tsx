import { useStyletron } from '@epo/epods-react-components-neutral/src/Themes';
import React, { createContext, ForwardedRef, ReactNode, useEffect, useMemo, useState } from 'react';
import { CorporateHeaderMenu } from './sections/Menu';
import { rootInnerStyles, rootStyles, rootWrapperStyles } from './styles';
import { CorporateHeaderNavigationItemProps, CorporateHeaderStandardProps } from './types';
import CorporateHeaderRootBorderBottom from './views/RootBorderBottom';

export const CorporateHeaderContext = createContext<{
	isOpened: boolean;
	setIsOpened: React.Dispatch<React.SetStateAction<boolean>>;
	isScrolled: boolean;
	setIsScrolled: React.Dispatch<React.SetStateAction<boolean>>;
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
		const [isOpened, setIsOpened] = useState(false);
		const [isScrolled, setIsScrolled] = useState(false);
		const [selectedMenu, setSelectedMenu] = useState(0);
		const [selectedItemProps, setSelectedItemProps] = useState<ReactNode | null>(null);
		const [level1Items, setLevel1Items] = useState<CorporateHeaderNavigationItemProps>([]);
		const [selectedLevel1Props, setSelectedLevel1Props] = useState<CorporateHeaderNavigationItemProps>([]);
		const [selectedLevel2Props, setSelectedLevel2Props] = useState<CorporateHeaderNavigationItemProps>([]);

		const value = useMemo(
			() => ({
				isOpened,
				setIsOpened,
				isScrolled,
				setIsScrolled,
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
			[
				isOpened,
				isScrolled,
				selectedMenu,
				selectedItemProps,
				level1Items,
				selectedLevel1Props,
				selectedLevel2Props,
			],
		);

		useEffect(() => {
			if (isOpened === false) {
				setTimeout(() => {
					setSelectedMenu(0);
					setSelectedItemProps(null);
					setLevel1Items([]);
					setSelectedLevel1Props([]);
					setSelectedLevel2Props([]);
				}, 500);
			}
		}, [isOpened]);

		useEffect(() => {
			const handleScroll = () => {
				setIsScrolled(window.scrollY > 0);
			};

			window.addEventListener('scroll', handleScroll);

			return () => {
				window.removeEventListener('scroll', handleScroll);
			};
		}, []);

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
				<CorporateHeaderRootBorderBottom isScrolled={isScrolled} />
			</div>
		);
	},
);
