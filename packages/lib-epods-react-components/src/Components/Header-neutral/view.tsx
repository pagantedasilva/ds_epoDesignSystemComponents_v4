import React, { useState, forwardRef } from 'react';

import { useStyletron } from '../../Themes';
import { ActiveSideCanvas, IDummyProps, UtilitySideCanvasKeys } from './types';

import HeaderContainer from './Components/HeaderContainer';
import { headerRootStyles, sideCanvasTitleStyle } from './styles';
import ProductLogo from './Components/ProductLogo';
import SidebarToggle from './Components/SidebarToggle';
import { AppSwitcher } from '../AppSwitcher';
import { Utilities } from './Components/Utilities';
import { SideCanvas } from '../SideCanvas';
import useOnClickOutside from '../../Utilities/hooks/useOnClickOutside';
import { CloseButtonComponent } from '../../Utilities/utils/CloseButtonComponent';
import HeaderDivider from './Components/HeaderDivider';

export const View = forwardRef<HTMLElement, IDummyProps>((props, ref) => {
  const {
    size = 'default',
    toggleSidebar,
    sidebarIsOpen,
    sidebarIconToggleClassName,
    sidebarButton,
    onClickSidebarToggle,
    onTouchStartSidebarToggle,
    productLogo,
    productLogoClassname,
    productLogoContainer,
    tooltipProductLogo,
    showProductLogoTooltipWhenViewportWidthHas,
    productName,
    zIndex,
    leftLayout,
    rightLayout,
    leftLayoutClassname,
    rightLayoutClassname,
    utilityConfigProps,
    utilitiesContainerClassName,
    extraUtilityActions,
    sideCanvasProps,
    ...rest
  } = props;

  const [css]: any = useStyletron();
  const [activeSideCanvas, setActiveSideCanvas] = useState<ActiveSideCanvas>(() => {
    return ActiveSideCanvas.NONE;
  });
  const [isHeaderSideCanvasOpen, setIsHeaderSideCanvasOpen] = useState<boolean>(false);

  // Refs for utility buttons to include in focus lock
  const settingsButtonRef = React.useRef<HTMLSpanElement>(null);
  const helpButtonRef = React.useRef<HTMLSpanElement>(null);
  const appSwitcherButtonRef = React.useRef<HTMLSpanElement>(null);
  const aiButtonRef = React.useRef<HTMLSpanElement>(null);

  // Mapping of ActiveSideCanvas to their corresponding button refs
  const buttonRefMap: Record<ActiveSideCanvas, React.RefObject<HTMLSpanElement> | undefined> = {
    [ActiveSideCanvas.SETTINGS]: settingsButtonRef,
    [ActiveSideCanvas.HELP]: helpButtonRef,
    [ActiveSideCanvas.APP_SWITCHER]: appSwitcherButtonRef,
    [ActiveSideCanvas.KS]: undefined,
    [ActiveSideCanvas.NONE]: undefined,
    [ActiveSideCanvas.AI]: aiButtonRef,
    [ActiveSideCanvas.SECOND_WINDOW]: undefined,
    [ActiveSideCanvas.EXTERNAL]: undefined,
  };

  const clearSideCanvas = () => {
    setIsHeaderSideCanvasOpen(false);
    setActiveSideCanvas(ActiveSideCanvas.NONE);
  };

  const onClickOutsideInternalHandler = () => {
    clearSideCanvas();
  };

  const handleUtilitiesKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Escape' && isHeaderSideCanvasOpen) {
      clearSideCanvas();
    }
  };

  const getFocusShards = () => {
    const buttonRef = buttonRefMap[activeSideCanvas];
    return buttonRef ? [buttonRef] : [];
  };

  const { ref: refOnClickOutside } = useOnClickOutside(onClickOutsideInternalHandler, {
    epoDataAttribute: 'data-epo',
    epoDataAttributeValue: 'header-right-container',
  });
  const headerContainerStyle = headerRootStyles({ size, zIndex });

  const handleUtilityClick = (canvas: ActiveSideCanvas) => {
    const isValidCanvas = [
      ActiveSideCanvas.HELP,
      ActiveSideCanvas.APP_SWITCHER,
      ActiveSideCanvas.SETTINGS,
      ActiveSideCanvas.AI,
    ].includes(canvas);

    if (isHeaderSideCanvasOpen) {
      const shouldClose = activeSideCanvas === canvas || canvas === ActiveSideCanvas.SECOND_WINDOW;
      const nextCanvas = shouldClose || !isValidCanvas ? ActiveSideCanvas.NONE : canvas;
      setIsHeaderSideCanvasOpen(!shouldClose);
      setActiveSideCanvas(nextCanvas);
    } else {
      setIsHeaderSideCanvasOpen(isValidCanvas);
      setActiveSideCanvas(isValidCanvas ? canvas : ActiveSideCanvas.NONE);
    }
  };

  /**
   * Render the header of the side canvas of the accepted utilities (settings, help, appSwitcher)
   * @param type
   * @returns
   */
  const renderSideCanvasHeader = (type: UtilitySideCanvasKeys) => {
    const title = utilityConfigProps?.[type]?.sideCanvasProps?.title;
    const isCloseable = utilityConfigProps?.[type]?.sideCanvasProps?.isCloseable;

    return (
      (title || isCloseable) && (
        <div
          className={`d-flex align-items-center p-m border-bottom w-100 ${title ? 'justify-content-between' : 'justify-content-end'}`}
        >
          {title && <h2 className={css({ ...sideCanvasTitleStyle })}>{title}</h2>}
          {isCloseable && (
            <CloseButtonComponent onClick={() => clearSideCanvas()} data-matomo-id="ds-header-settings-button-close" />
          )}
        </div>
      )
    );
  };

  const renderContainer = (type: UtilitySideCanvasKeys) => {
    const container = utilityConfigProps?.[type]?.sideCanvasProps?.container;

    if (typeof container === 'function') {
      return (container as (args: { close: () => void }) => React.ReactNode)({ close: clearSideCanvas });
    }

    if (React.isValidElement(container)) {
      return container;
    }

    return null;
  };

  return (
    <>
      <HeaderContainer className={'pl-s ' + css({ ...headerContainerStyle })} {...rest} ref={ref}>
        <div data-header="product" className="d-flex align-items-center">
          {toggleSidebar && (
            <>
              <SidebarToggle
                sidebarIconToggleClassName={sidebarIconToggleClassName}
                size={size}
                onClickSidebarToggle={(state) => onClickSidebarToggle && onClickSidebarToggle(state)}
                onTouchStartSidebarToggle={(state) => onTouchStartSidebarToggle && onTouchStartSidebarToggle(state)}
                sidebarIsOpen={sidebarIsOpen}
                sidebarButton={sidebarButton}
              />
              <HeaderDivider />
            </>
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
            <span
              className={
                (size === 'compact' ? 'h5' : 'h4') +
                ' ' +
                css({
                  display: 'var(--epods--header-product-name-display)',
                  width: 'max-content',
                })
              }
            >
              {productName}
            </span>
          )}
          {leftLayout && <HeaderDivider />}
        </div>
        <div className="d-flex w-100">
          <div className={leftLayoutClassname}>{leftLayout}</div>
          <div className={rightLayoutClassname}>{rightLayout}</div>
        </div>
        <div className="d-flex" data-epo="header-right-container" onKeyDown={handleUtilitiesKeyDown}>
          <Utilities
            size={size}
            extraUtilityActions={extraUtilityActions}
            activeSideCanvas={activeSideCanvas}
            utilityConfigProps={utilityConfigProps}
            updateCanvasState={handleUtilityClick}
            isSideCanvasOpen={isHeaderSideCanvasOpen}
            buttonRefMap={buttonRefMap}
          />
        </div>
      </HeaderContainer>
      <SideCanvas
        ref={refOnClickOutside}
        offset={size === 'compact' ? '42px' : '60px'}
        offsetContainer
        closeOnClickOutside
        isOpen={isHeaderSideCanvasOpen}
        onClose={() => setIsHeaderSideCanvasOpen(false)}
        backdrop={true}
        anchorPosition="right"
        id="header-side-canvas"
        shards={getFocusShards()}
        {...sideCanvasProps}
      >
        <div>
          {activeSideCanvas === ActiveSideCanvas.AI && (
            <>
              {renderSideCanvasHeader(ActiveSideCanvas.AI)}
              {renderContainer(ActiveSideCanvas.AI)}
            </>
          )}
          {activeSideCanvas === ActiveSideCanvas.SETTINGS && (
            <>
              {renderSideCanvasHeader(ActiveSideCanvas.SETTINGS)}
              {renderContainer(ActiveSideCanvas.SETTINGS)}
            </>
          )}
          {activeSideCanvas === ActiveSideCanvas.HELP && (
            <>
              {renderSideCanvasHeader(ActiveSideCanvas.HELP)}
              {renderContainer(ActiveSideCanvas.HELP)}
            </>
          )}
          {activeSideCanvas === ActiveSideCanvas.APP_SWITCHER && (
            <>
              {renderSideCanvasHeader(ActiveSideCanvas.APP_SWITCHER)}
              <div>
                {utilityConfigProps?.appSwitcher?.buttonProps?.isEnabled ? (
                  renderContainer(ActiveSideCanvas.APP_SWITCHER)
                ) : (
                  <AppSwitcher dragOverlayZIndex={1142} />
                )}
              </div>
            </>
          )}
        </div>
      </SideCanvas>
    </>
  );
});
