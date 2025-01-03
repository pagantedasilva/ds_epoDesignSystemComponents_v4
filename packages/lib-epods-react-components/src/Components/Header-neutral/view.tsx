import React, { useState } from 'react';

import { useStyletron } from '../../Themes';
import { ActiveSideCanvas, IDummyProps } from './types';

import useOnClickOutside from '../../Utilities/hooks/useOnClickOutside';
import { CloseButtonComponent } from '../../Utilities/utils/CloseButtonComponent';
import { AppSwitcher } from '../AppSwitcher';
import { SideCanvas } from '../SideCanvas';
import HeaderContainer from './Components/HeaderContainer';
import HeaderDivider from './Components/HeaderDivider';
import ProductLogo from './Components/ProductLogo';
import SidebarToggle from './Components/SidebarToggle';
import Utilities from './Components/Utilities';

import { headerRootStyles, sideCanvasTitleStyle } from './styles';

export const View = (props: IDummyProps) => {
  const {
    backgroundColor = 'var(--epods--color-bg)',
    size = 'default',
    toggleSidebar,
    sidebarState,
    sidebarToggleClassName,
    sidebarTooltipButton,
    onClickSidebarToggle,
    productLogo,
    productLogoClassname,
    productLogoContainer,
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
    appSwitcherApplications,
    appSwitcherHasLocalStoragePersistency,
    appSwitcherLocalStorageKey,
    appSwitcherIconography,
    onUserStateChange,
    settingsTitle = 'Settings',
    settingsContainer,
    helpTitle = 'Help',
    helpContainer,
    appSwitcherTitle = 'App switcher',
    leftLayout,
    rightLayout,
    leftLayoutClassname,
    rightLayoutClassname,
    tooltipProductLogo,
    showProductLogoTooltipWhenViewportWidthHas,
    ...rest
  } = props;

  const [css]: any = useStyletron();
  const [activeSideCanvas, setActiveSideCanvas] = useState<ActiveSideCanvas>(() => {
    return ActiveSideCanvas.NONE;
  });
  const [isHeaderSideCanvasOpen, setIsHeaderSideCanvasOpen] = useState<boolean>(false);

  const clearSideCanvas = () => {
    setIsHeaderSideCanvasOpen(false);
    setActiveSideCanvas(ActiveSideCanvas.NONE);
  };

  const onClickOutsideInternalHandler = () => {
    clearSideCanvas();
  };

  const { ref } = useOnClickOutside(onClickOutsideInternalHandler, {
    epoDataAttribute: 'data-epo',
    epoDataAttributeValue: 'header-right-container',
  });
  const headerContainerStyle = headerRootStyles({ size, backgroundColor, zIndex });

  const handleSettingsClick = () => {
    setIsHeaderSideCanvasOpen((isOpen) => {
      return !(isOpen && activeSideCanvas === ActiveSideCanvas.SETTINGS);
    });
    setActiveSideCanvas(ActiveSideCanvas.SETTINGS);
  };

  const handleHelpClick = () => {
    setIsHeaderSideCanvasOpen((isOpen) => {
      return !(isOpen && activeSideCanvas === ActiveSideCanvas.HELP);
    });
    setActiveSideCanvas(ActiveSideCanvas.HELP);
  };

  const handleGlobalNavigationClick = () => {
    setIsHeaderSideCanvasOpen((isOpen) => {
      return !(isOpen && activeSideCanvas === ActiveSideCanvas.APP_SWITCHER);
    });
    setActiveSideCanvas(ActiveSideCanvas.APP_SWITCHER);
  };

  const renderSettingsContent = () => {
    const { settingsContainer } = props;

    if (typeof settingsContainer === 'function') {
      return (settingsContainer as (props: { close: () => void }) => React.ReactNode)({ close: clearSideCanvas });
    }
    return settingsContainer;
  };

  const renderHelpContent = () => {
    const { helpContainer } = props;

    if (typeof helpContainer === 'function') {
      return (helpContainer as (props: { close: () => void }) => React.ReactNode)({ close: clearSideCanvas });
    }
    return helpContainer;
  };

  return (
    <>
      {/*  <MatomoProvider value={instance}> */}
      <HeaderContainer
        backgroundColor={backgroundColor}
        zIndex={zIndex}
        size={size}
        className={'pl-s ' + css({ ...headerContainerStyle })}
        {...rest}
      >
        <div data-header="product" className="d-flex align-items-center">
          {toggleSidebar && (
            <SidebarToggle
              sidebarToggleClassName={sidebarToggleClassName}
              size={size}
              onClickSidebarToggle={(state) => onClickSidebarToggle && onClickSidebarToggle(state)}
              sidebarState={isHeaderSideCanvasOpen}
              sidebarTooltipButton={sidebarTooltipButton}
            />
          )}
          {productLogo && (
            <ProductLogo
              tooltipProductLogo={tooltipProductLogo}
              size={size}
              productLogoClassname={productLogoClassname}
              productLogoContainer={productLogoContainer}
              tooltipPlacement={toggleSidebar ? 'bottom' : 'bottomLeft'}
              showProductLogoTooltipWhenViewportWidthHas={showProductLogoTooltipWhenViewportWidthHas}
            />
          )}
          {productName && (
            <h1
              className={'h3 ' + css({
                display: 'var(--epods--header-product-name-display)',
                paddingRight: 'var(--epods--space-inset-s2)',
                width: 'max-content',
                // fontFamily: 'inherit',
                // fontWeight: 'var(--epods--text-h3-font-weight)'
              })}
            >
              {productName}
            </h1>
          )}
          <HeaderDivider hasLeftSpacing={false} />
        </div>
        <div className="d-flex w-100">
          <div className={leftLayoutClassname}>{leftLayout}</div>
          <div className={rightLayoutClassname}>{rightLayout}</div>
        </div>
        <div className="d-flex" data-epo="header-right-container">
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
        </div>
      </HeaderContainer>
      <SideCanvas
        ref={ref}
        className={css({ zIndex: '1 !important', padding: '200px' })}
        offset={size === 'compact' ? '42px' : '60px'}
        closeOnClickOutside
        isOpen={isHeaderSideCanvasOpen}
        onClose={() => setIsHeaderSideCanvasOpen(false)}
        backdrop={true}
        anchorPosition="right"
      >
        <div>
          {activeSideCanvas === ActiveSideCanvas.SETTINGS && (
            <div>
              <div className="d-flex align-items-center justify-content-between p-m border-bottom">
                <h2 className={css({ ...sideCanvasTitleStyle })}>{settingsTitle}</h2>
                <CloseButtonComponent onClick={() => clearSideCanvas()} matomoId="ds-header-settings-button-close" />
              </div>
              {renderSettingsContent()}
            </div>
          )}
          {activeSideCanvas === ActiveSideCanvas.HELP && (
            <div>
              <div className="d-flex align-items-center justify-content-between p-m border-bottom">
                <h2 className={css({ ...sideCanvasTitleStyle })}>{helpTitle}</h2>
                <CloseButtonComponent onClick={() => clearSideCanvas()} matomoId="ds-header-help-button-close" />
              </div>
              {renderHelpContent()}
            </div>
          )}
          {activeSideCanvas === ActiveSideCanvas.APP_SWITCHER && (
            <div>
              <div className="d-flex align-items-center justify-content-between p-m border-bottom">
                <h2 className={css({ ...sideCanvasTitleStyle })}>{appSwitcherTitle}</h2>
                <CloseButtonComponent
                  onClick={() => clearSideCanvas()}
                  matomoId="ds-header-app-switcher-button-close"
                />
              </div>
              <div>
                <AppSwitcher
                  isDraggable={isAppSwitcherDraggable}
                  onStateChange={onUserStateChange}
                  applications={appSwitcherApplications}
                  localStorageKey={appSwitcherLocalStorageKey}
                  hasLocalStoragePersistency={appSwitcherHasLocalStoragePersistency}
                  iconography={appSwitcherIconography}
                  dragOverlayZIndex={1142}
                />
              </div>
            </div>
          )}
        </div>
      </SideCanvas>
    </>
  );
};
