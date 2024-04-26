import React, { useState, useEffect, useRef, useImperativeHandle } from 'react';


import { useStyletron } from '../../Themes';
import { Button } from '../Button';
import { Tooltip } from '../Tooltip';
import { FormControl } from '../Form-control';
import { Input } from '../Input';

import { ArrowForward } from '../../Icons/ArrowForward';

import { ActiveSideCanvas, IDummyProps } from './types';

import { focusRingOutline } from '../../Themes/base/focusRing';
import { borderRadius } from '../../Utilities/utils/Theming';
// import { containerStyleBySize, cssStyleBySize, iconSize, itemFileNumberInputStyling, popoverStylesBySize } from './styles';

///---- 

import { Container } from '../../Lib/Container';
import HeaderContainer from './Components/HeaderContainer';
import { headerRootStyles } from './styles';
import ProductLogo from './Components/ProductLogo';
import SidebarToggle from './Components/SidebarToggle';
import { ButtonGroup } from '../Button-group';
import Utilities from './Components/Utilities';
import { SideCanvas } from '../SideCanvas';
import useOnClickOutside from '../../Utilities/hooks/useOnClickOutside';
import { AppSwitcher } from '../AppSwitcher';
import { CloseButtonComponent } from '../../Utilities/utils/CloseButtonComponent';
import { sizes } from '../Icon/styles';
import LeftContainer from '../Header-next/components/LeftContainer';

/** TB updated
 * Behaviour: 
 * 
 * List is open onFocus, onChange, onClick (case of error state) or using Arrow up/down  
 * The cursor has to stay always in the input
 * The highlight item is not always done (see below)
 * 	- no highliht (-1) when there is an empty string
 *  - highlight is done when there is a match and an input value 
 *  - Arrow down will highlight the 1st item of the list then another key down move down
 * Filtering (ON/OFF) is not always activ (filter the items list based on input match)
 *  - Enabled (ON) on copy/paste action (see noOftypings variable)
 * 	- Enabled (ON) on 1st typing in input
 * 	- Disabled (OFF) when any of onListClose, onItemSelect, onInputSelect is called
 * Elements are bold depending on the input match. No bold is applied if the input is empty
 * 
 */

export const View = (props: IDummyProps) => {
	const {
		backgroundColor = 'var(--epods--color-bg)',
		size = 'default',
		toggleSidebar,
		sidebarToggleClassName,
		onClickSidebarToggle,
		productLogo,
		productLogoClassname,
		productLogoSource,
		productLogoAsSVG,
		productName,
		zIndex,
		enableAppSwitcher,
		onClickEnableAppSwitcher,
		enableSettings,
		onClickEnableSettings,
		enableHelp,
		onClickEnableHelp,
		enable2ndWindow,
		onClickEnable2ndWindow,
		utilitiesContainerClassName,
		extraUtilityActions,
		isAppSwitcherDraggable,
		onUserStateChange,
		settingsTitle = 'Settings',
		settingsContainer,
		helpTitle = 'Help',
		helpContainer,
		appSwitcherTitle = "App switcher",
		leftLayout,
		rightLayout,
		...rest
	} = props;

	const [css]: any = useStyletron();

	const [activeSideCanvas, setActiveSideCanvas] = useState<ActiveSideCanvas>(ActiveSideCanvas.NONE);
	const [isHeaderSideCanvasOpen, setIsHeaderSideCanvasOpen] = useState<boolean>(false);

	const clearSideCanvas = () => {
		setIsHeaderSideCanvasOpen(false);
		setActiveSideCanvas(ActiveSideCanvas.NONE);
	}

	const onClickOutsideInternalHandler = () => {
		clearSideCanvas();
	}

	const { ref } = useOnClickOutside(onClickOutsideInternalHandler, { epoDataAttribute: "data-header-epo", epoDataAttributeValue: "header-right-container" });
	const headerContainerStyle = headerRootStyles({ size, backgroundColor, zIndex });

	const handleSettingsClick = () => {
		setIsHeaderSideCanvasOpen((isOpen) => {
			return !(isOpen && activeSideCanvas === ActiveSideCanvas.SETTINGS)
		});
		setActiveSideCanvas(ActiveSideCanvas.SETTINGS);
	};

	const handleHelpClick = () => {
		setIsHeaderSideCanvasOpen((isOpen) => {
			return !(isOpen && activeSideCanvas === ActiveSideCanvas.HELP)
		});
		setActiveSideCanvas(ActiveSideCanvas.HELP);
	};

	const handleGlobalNavigationClick = () => {
		setIsHeaderSideCanvasOpen((isOpen) => {
			return !(isOpen && activeSideCanvas === ActiveSideCanvas.APP_SWITCHER)
		});
		setActiveSideCanvas(ActiveSideCanvas.APP_SWITCHER);
	};

	const handleShortcutsClick = () => {
		setIsHeaderSideCanvasOpen(false);
		setActiveSideCanvas(ActiveSideCanvas.KS);
	};

	return <>
		<HeaderContainer backgroundColor={backgroundColor} className={'pl-s ' + css({ ...headerContainerStyle })} {...rest}>
			<div data-header="product" className='d-flex align-items-center'>
				{toggleSidebar && <SidebarToggle sidebarToggleClassName={sidebarToggleClassName} size={size} onClickSidebarToggle={onClickSidebarToggle} />}
				{productLogo && <ProductLogo size={size} productLogoClassname={productLogoClassname} productLogoSource={productLogoSource} productLogoAsSVG={productLogoAsSVG} />}
				{productName && <div className={css({ display: 'var(--epods--header-product-name-display)' })}>{productName}</div>}
			</div>
			<div className='d-flex flex-grow-1 justify-content-between'>
			<div>
				{leftLayout}
			</div>
			<div>
				{rightLayout}
			</div>
			</div>
			<div data-header="utility-area" className='d-flex'>
				<Utilities
					size={size}
					extraUtilityActions={extraUtilityActions}
					enableAppSwitcher={enableAppSwitcher}
					enableSettings={enableSettings}
					enableHelp={enableHelp}
					enable2ndWindow={enable2ndWindow}
					onClickEnableAppSwitcher={() => {
						handleGlobalNavigationClick();
						return onClickEnableAppSwitcher;
					}}
					onClickEnableSettings={() => {
						handleSettingsClick();
						return onClickEnableSettings;
					}}
					onClickEnableHelp={() => {
						handleHelpClick();
						return onClickEnableHelp;
					}}
					onClickEnable2ndWindow={onClickEnable2ndWindow}
					activeSideCanvas={activeSideCanvas}
				/>
				{/* <ButtonGroup mode='checkbox' selected={[1]} theme='toggle' hideLabel className="ml-auto" columnGap="10px">
				<Button iconBefore='mode_edit' aria-label='icon button' className='justify-content-start'>
					Edit
				</Button>
				<Button iconBefore='search' aria-label='icon button' className='ml-s justify-content-start'>
					Search
				</Button>
				<Button iconBefore='chat' aria-label='icon button' className='justify-content-start'>
					Open chat window
				</Button>
			</ButtonGroup> */}
			</div>
		</HeaderContainer>
		<SideCanvas
			ref={ref}
			className={css({ zIndex: '1 !important', padding: '200px' })}
			width="500px"
			offset={size === 'compact' ? "8px" : "26px"}
			closeOnClickOutside
			isOpen={isHeaderSideCanvasOpen}
			onClose={() => setIsHeaderSideCanvasOpen(false)}
			backdrop={true}
			anchorPosition='right'>
			<div className='pt-l'>
				{activeSideCanvas === ActiveSideCanvas.SETTINGS && (
					<div>
						<div className='d-flex align-items-center justify-content-between p-m'>
							<h2 id="aside-label" className="h1">
								{settingsTitle}
							</h2>
							<CloseButtonComponent onClick={() => clearSideCanvas()} />
						</div>
						{settingsContainer}
					</div>
				)}
				{activeSideCanvas === ActiveSideCanvas.HELP && (
					<div>
						<div className='d-flex align-items-center justify-content-between p-m'>
							<h2 id="aside-label" className="h1">
								{helpTitle}
							</h2>
							<CloseButtonComponent onClick={() => clearSideCanvas()} />
						</div>
						{helpContainer}
					</div>
				)}
				{activeSideCanvas === ActiveSideCanvas.APP_SWITCHER && (
					<div>
						<div className='d-flex align-items-center justify-content-between p-m'>
							<h2 id="aside-label" className="h1">
								{appSwitcherTitle}
							</h2>
							<CloseButtonComponent onClick={() => clearSideCanvas()} />
						</div>
						<div>
							<AppSwitcher isDraggable={isAppSwitcherDraggable} onStateChange={onUserStateChange} />
						</div>
					</div>
				)}
			</div>
		</SideCanvas>
	</>
}