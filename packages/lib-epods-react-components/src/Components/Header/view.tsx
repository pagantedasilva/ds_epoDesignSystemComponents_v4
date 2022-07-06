import React from 'react';
import { Avatar, Button, Input } from '..';
import * as meta from '../../meta-data.json';
import { useStyletron } from '../../Themes';
import { headerRootStyles } from './styles';
import { IDummyProps } from './types';

const HeaderContainer = ({ className, children, backgroundColor, zIndex, ...rest }: IDummyProps) => {
	const [css]: any = useStyletron();
	let cssClass = css(headerRootStyles({ backgroundColor, zIndex }));
	if (className) {
		cssClass = css(headerRootStyles({ backgroundColor, zIndex })) + ' ' + className;
	}

	return (
		<header data-epo={`epo-header-${meta.version}`} className={cssClass} {...rest}>
			{children}
		</header>
	);
};

const HeaderTitle = ({ onClickProductName, className, ...props }: any) => {
	const [css]: any = useStyletron();

	const onClick = (event: MouseEvent) => {
		if (onClickProductName) {
			onClickProductName(event);
		}
	};

	return (
		<div
			{...props}
			onClick={(event: any) => onClick(event)}
			className={`${className} ${css({
				marginBottom: '0',
				marginTop: '0',
				fontWeight: 100,
				fontFamily: 'var(--epods--font-base-semibold)',
				marginLeft: 'var(--epods--header-menu-margin-right)',
				paddingRight: '0',
				overflow: 'hidden',
				textOverflow: 'ellipsis',
				whiteSpace: 'nowrap',
			})}`}
		></div>
	);
};

const HeaderSubContainerLeft = ({ className, ...props }: any) => {
	const [css]: any = useStyletron();
	return (
		<div
			{...props}
			className={`${className} ${css({
				display: 'flex',
				height: '100%',
				alignItems: 'center',
				flex: 1,
			})}`}
		></div>
	);
};

const HeaderSubContainerRight = ({ className, ...props }: any) => {
	const [css]: any = useStyletron();
	return (
		<div
			{...props}
			className={`${className} ${css({
				display: 'flex',
				height: '100%',
				alignItems: 'center',
			})}`}
		></div>
	);
};

/**
 * onClick & href ?
 * @param onClickEpoLogo
 */
const HeaderLogo = ({ onClickEpoLogo }: { onClickEpoLogo?: (event: any) => void }) => {
	const onClick = (event: MouseEvent) => {
		if (onClickEpoLogo) {
			onClickEpoLogo(event);
		}
	};

	return (
		<a
			href="[targetURL]" // Were does the target URL come from?
			title="Go to EPO Homepage"
			aria-label="Go to EPO Homepage"
			onClick={(event: any) => onClick(event)}
		>
			{/* EPO logo SVG / IMG ? Where is it stored? */}
			<img src="images/epo-logo_colored.png" alt="Logo of the European Patent Office" />
		</a>
	);
};

const SearchBar = ({ onSearchType, onSearch }: any) => {
	const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
		if (onSearchType) {
			onSearchType(event);
		}
	};
	return (
		<Input
			clearable
			placeholder="Search"
			aria-label="global search"
			iconBefore="search"
			className="w-22-24 mr-m"
			onKeyDown={onKeyDown}
		/>
	);
};

const UtilityComponent = ({
	icon,
	ariaLabel,
	onUtilityClick,
}: {
	icon: string;
	ariaLabel?: string;
	onUtilityClick?: (event: any) => any;
}) => {
	return (
		<Button
			theme="toggle"
			iconBefore={icon}
			aria-label={ariaLabel}
			className="h-100 px-l border-0 rounded-0"
			onClick={onUtilityClick}
		/>
	);
};

const AvatarComponent = ({ username, onClickAvatar }: { username: string; onClickAvatar?: (event: any) => void }) => {
	const onClick = (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
		if (onClickAvatar) {
			onClickAvatar(event);
		}
	};

	return (
		<Button theme="toggle" style={{ width: '60px' }} className="h-100 px-l border-0 rounded-0" onClick={onClick}>
			<Avatar name={username} />
		</Button>
	);
};

const switchTheme = (event: any) => {
	const target = event.target.closest('#theme-switcher-control');
	const targetClasses = target.getAttribute('class');
	let targetClass;
	if (targetClasses === null) {
		targetClass = 'dark';
	} else {
		const classesWithSwitchedThemeValue = targetClasses.includes('light')
			? targetClasses.replace('light', 'dark')
			: targetClasses.replace('dark', 'light');
		targetClass = classesWithSwitchedThemeValue;
	}
	target && target.setAttribute('class', targetClass);
};

export const View = (props: IDummyProps) => {
	const {
		epoLogo,
		onClickEpoLogo,
		hamburgerMenu,
		onHamburgerMenu,
		neutralLogo,
		productName,
		onClickProductName,
		leftLayout,
		rightLayout,
		search,
		onSearchType,
		themeSwitch,
		onThemeSwitch,
		keyboardShortcut,
		onClickKeyboardShortcut,
		customUtilities,
		username,
		onClickAvatar,
		backgroundColor = 'var(--epods--color-bg)',
		...rest
	} = props;
	return (
		<HeaderContainer backgroundColor={backgroundColor} {...rest}>
			<HeaderSubContainerLeft>
				{/* 
				- Hamburger menu
				- EPO Logo
				- Neutral Logo
				- EPO product (Header title)
				- Placeholder left
				*/}
				{hamburgerMenu && <UtilityComponent icon="menu" ariaLabel="menu" onUtilityClick={onHamburgerMenu} />}
				{epoLogo && <HeaderLogo onClickEpoLogo={onClickEpoLogo} />}
				{neutralLogo}
				{productName && <HeaderTitle onClickProductName={onClickProductName}>{productName}</HeaderTitle>}
				{leftLayout}
			</HeaderSubContainerLeft>
			<HeaderSubContainerRight>
				{rightLayout}
				{search && <SearchBar onSearchType={onSearchType} />}
				{customUtilities &&
					customUtilities.map((utility, i) => {
						const key = new Date().toDateString() + i;
						return <React.Fragment key={key}>{utility.content}</React.Fragment>;
					})}
				{themeSwitch && (
					<UtilityComponent
						icon="wb_sunny"
						ariaLabel="theme change"
						onUtilityClick={(event: MouseEvent) => {
							switchTheme(event);
							onThemeSwitch && onThemeSwitch(event);
						}}
					/>
				)}
				{keyboardShortcut && (
					<UtilityComponent
						icon="keyboard"
						ariaLabel="keyboard shortcut"
						onUtilityClick={(event: MouseEvent) => {
							onClickKeyboardShortcut && onClickKeyboardShortcut(event);
						}}
					/>
				)}
				{username && <AvatarComponent username={username} onClickAvatar={onClickAvatar} />}
				{/* 
				- Placeholder right
				- Search
				- Custom Utilities
				- Default Utilities
				- Avatar
				- Action button
				*/}
			</HeaderSubContainerRight>
		</HeaderContainer>
	);
};
