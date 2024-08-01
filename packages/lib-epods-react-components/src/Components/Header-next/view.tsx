import React, { useState } from 'react';
import { Container } from '../../Lib/Container';
import meta from '../../meta-data.json';
import { useStyletron } from '../../Themes';
import { headerRootStyles } from './styles';
import { IDummyProps } from './types';
import LeftContainer from './components/LeftContainer';
import RightContainer from './components/RightContainer';
import ShortcutsListDrawer from '../../Lib/KeyboardShortcuts/ui/ShortcutsListDrawer';
import useOnClickOutside from '../../Utilities/hooks/useOnClickOutside';
import { SideCanvas } from '../SideCanvas';
import { ActiveSideCanvas } from './types';
import { AppSwitcher } from '../AppSwitcher';
import { Button } from '../Button';

const HeaderContainer = ({ className, children, backgroundColor, zIndex, size = 'default', ...rest }: IDummyProps) => {
  const [css]: any = useStyletron();

  let cssClass = css(headerRootStyles({ backgroundColor, zIndex, size }));
  if (className) {
    cssClass = css(headerRootStyles({ backgroundColor, zIndex, size })) + ' ' + className;
  }

  return (
    <header data-epo={`epo-header-${meta.version}`} className={cssClass} {...rest}>
      {children}
    </header>
  );
};

export const View = (props: IDummyProps) => {
  const {
    epoLogo,
    epoLogoSrcPath,
    epoLogoTargetUrl,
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
    searchButton,
    connectivityStatus,
    languageSelector,
    voiceCommand,
    onClickVoiceCommand,
    themeSwitch,
    onThemeSwitch,
    secondWindow,
    keyboardShortcut,
    onClickKeyboardShortcut,
    settings,
    help,
    globalNavigation,
    isAppSwitcherDraggable,
    appSwitcherApplications,
    appSwitcherHasLocalStoragePersistency,
    appSwitcherLocalStorageKey,
    appSwitcherIconography,
    onClickSearchButton,
    onClickConnectivityStatus,
    onClickSecondWindow,
    onClickHelp,
    onClickGlobalNavigation,
    onUserStateChange,
    customUtilities,
    username,
    onClickAvatar,
    onClickLanguageSelector,
    onClickSettings,
    backgroundColor = 'var(--epods--color-bg)',
    loggedInUser,
    reposiveWidth,
    ...rest
  } = props;

  const [css]: any = useStyletron();

  const onClickOutsideInternalHandler = () => {
    setIsHeaderSideCanvasOpen(false);
    setIsHeaderSideCanvasOpen(false);
    setActiveSideCanvas(ActiveSideCanvas.NONE);
  };

  const { ref } = useOnClickOutside(onClickOutsideInternalHandler, {
    epoDataAttribute: 'data-epo',
    epoDataAttributeValue: 'header-right-container',
  });

  const [activeSideCanvas, setActiveSideCanvas] = useState<ActiveSideCanvas>(ActiveSideCanvas.NONE);
  const [isHeaderSideCanvasOpen, setIsHeaderSideCanvasOpen] = useState<boolean>(false);
  const [containerWidth, setContainerWidth] = useState(3000);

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

  const handleShortcutsClick = () => {
    setIsHeaderSideCanvasOpen(false);
    setActiveSideCanvas(ActiveSideCanvas.KS);
  };

  return (
    <div data-abc="abc">
      <Container
        definition={[]}
        onChange={(_vars: any, _size: any) => {
          setContainerWidth(_size);
        }}
      >
        <HeaderContainer backgroundColor={backgroundColor} className={css({ position: 'relative' })} {...rest}>
          <LeftContainer
            leftLayout={leftLayout}
            hamburgerMenu={hamburgerMenu}
            epoLogo={epoLogo}
            neutralLogo={neutralLogo}
            reposiveWidth={reposiveWidth}
            containerWidth={containerWidth}
            productName={productName}
            onHamburgerMenu={onHamburgerMenu}
            onClickEpoLogo={onClickEpoLogo}
            epoLogoSrcPath={epoLogoSrcPath}
            epoLogoTargetUrl={epoLogoTargetUrl}
            onClickProductName={onClickProductName}
          />
          {/* todo-a11y: check if aria-label is required when tooltip is available */}
          <RightContainer
            rightLayout={rightLayout}
            search={search}
            onSearchType={onSearchType}
            customUtilities={customUtilities}
            searchButton={searchButton}
            onClickSearchButton={onClickSearchButton}
            connectivityStatus={connectivityStatus}
            onClickConnectivityStatus={onClickConnectivityStatus}
            languageSelector={languageSelector}
            onClickLanguageSelector={onClickLanguageSelector}
            voiceCommand={voiceCommand}
            onClickVoiceCommand={onClickVoiceCommand}
            themeSwitch={themeSwitch}
            onThemeSwitch={onThemeSwitch}
            secondWindow={secondWindow}
            onClickSecondWindow={onClickSecondWindow}
            keyboardShortcut={keyboardShortcut}
            onClickKeyboardShortcut={onClickKeyboardShortcut}
            settings={settings}
            onClickSettings={onClickSettings}
            help={help}
            onClickHelp={onClickHelp}
            globalNavigation={globalNavigation}
            onClickGlobalNavigation={onClickGlobalNavigation}
            username={username}
            onClickAvatar={onClickAvatar}
            handleSettingsClick={handleSettingsClick}
            handleShortcutsClick={handleShortcutsClick}
            handleHelpClick={handleHelpClick}
            handleGlobalNavigationClick={handleGlobalNavigationClick}
          />
        </HeaderContainer>
        <SideCanvas
          ref={ref}
          className={css({ zIndex: '1 !important', padding: '200px' })}
          width="500px"
          // offset="60px" // we need to figure if we keep value. to check depending on viewports
          closeOnClickOutside
          isOpen={isHeaderSideCanvasOpen}
          onClose={() => setIsHeaderSideCanvasOpen(false)}
          backdrop={false}
          anchorPosition="right"
        >
          <div className="pt-l">
            {activeSideCanvas === ActiveSideCanvas.SETTINGS && (
              <div className="p-m">
                <h2 id="aside-label" className="h1">
                  Settings content
                </h2>
                <Button onClick={() => setIsHeaderSideCanvasOpen(false)}>Close</Button>
              </div>
            )}
            {activeSideCanvas === ActiveSideCanvas.HELP && (
              <div className="p-m">
                <h2 id="aside-label" className="h1 pl-m">
                  Help content
                </h2>
                <Button onClick={() => setIsHeaderSideCanvasOpen(false)}>Close</Button>
              </div>
            )}
            {activeSideCanvas === ActiveSideCanvas.APP_SWITCHER && (
              <div className="pt-m">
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
            )}
          </div>
        </SideCanvas>
        {activeSideCanvas === ActiveSideCanvas.KS && (
          <ShortcutsListDrawer
            offset="40px"
            isOpen={activeSideCanvas === ActiveSideCanvas.KS}
            showBackdrop={false}
            onCloseShortcuts={() => {
              setActiveSideCanvas(ActiveSideCanvas.NONE);
            }}
          />
        )}
      </Container>
    </div>
  );
};
