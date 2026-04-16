import React from 'react';

import { useStyletron } from '../../../Themes';

import { ActiveSideCanvas, IUtilities, IUtilityButtonType, TooltipType } from '../types';
import { iconWrapperStyle } from '../styles';
import { MIcon } from '../../Icon';
import { Button } from '../../Button';
import { Popover } from '../../Popover';
import { PLACEMENT } from 'baseui/popover';
import { Tooltip } from '../../Tooltip';
import useScreenSize from '../../../Utilities/hooks/useScreenSize';
import { borderRadius } from '../../../Utilities/utils/Theming';

export const getTooltip = (isOpen: boolean, defaultTooltip, tooltip?: TooltipType) => {
  if (!tooltip) return defaultTooltip;

  if (typeof tooltip === 'string') {
    return tooltip;
  }

  return isOpen ? tooltip.open : tooltip.close;
};

export const getButtonKey = (type: ActiveSideCanvas, label: string, index: number) => {
  return type !== ActiveSideCanvas.NONE ? type : `${label}-${index}`;
};

export const Utilities: React.FunctionComponent<
  IUtilities & {
    activeSideCanvas: ActiveSideCanvas;
    isSideCanvasOpen: boolean;
    buttonRefMap: Record<ActiveSideCanvas, React.RefObject<HTMLSpanElement> | undefined>;
  }
> = ({
  size,
  utilitiesContainerClassName = '',
  extraUtilityActions,
  activeSideCanvas,
  utilityConfigProps,
  updateCanvasState,
  isSideCanvasOpen,
  buttonRefMap,
}) => {
  /**
   * Default values for tooltip utilities button
   */
  const DEFAULT_TOOLTIPS = {
    [ActiveSideCanvas.SECOND_WINDOW]: getTooltip(
      false,
      '2nd window',
      utilityConfigProps?.[ActiveSideCanvas.SECOND_WINDOW]?.buttonProps?.tooltip
    ),
    [ActiveSideCanvas.HELP]: getTooltip(
      false,
      'Help',
      utilityConfigProps?.[ActiveSideCanvas.HELP]?.buttonProps?.tooltip
    ),
    [ActiveSideCanvas.SETTINGS]: getTooltip(
      false,
      'Settings',
      utilityConfigProps?.[ActiveSideCanvas.SETTINGS]?.buttonProps?.tooltip
    ),
    [ActiveSideCanvas.APP_SWITCHER]: getTooltip(
      false,
      'App switcher',
      utilityConfigProps?.[ActiveSideCanvas.APP_SWITCHER]?.buttonProps?.tooltip
    ),
  };

  const [css] = useStyletron();
  const viewPortSize = useScreenSize();
  const [isListOpen, setIsListOpen] = React.useState(false);
  const spanRef = React.useRef<HTMLSpanElement | null>(null);

  const classname =
    'd-flex align-items-center ' + (utilitiesContainerClassName.length > 0 ? ' ' + utilitiesContainerClassName : '');
  const iconContainerClassname =
    ' d-flex align-items-center justify-content-center ' +
    css({
      ':hover': {
        cursor: 'pointer',
      },
      ...iconWrapperStyle(size),
      marginRight: 'var(--epods--space-inset-xs2)',
    });

  const canvasButtonConfigs: {
    key: ActiveSideCanvas;
    icon: string;
    matomoId: string;
    label: string;
  }[] = [
    {
      key: ActiveSideCanvas.SECOND_WINDOW,
      icon: 'window_expand',
      matomoId: 'ds-header-second-window-button',
      label: '2nd window',
    },
    {
      key: ActiveSideCanvas.HELP,
      icon: 'help',
      matomoId: 'ds-header-help-button',
      label: 'Help',
    },
    {
      key: ActiveSideCanvas.SETTINGS,
      icon: 'settings',
      matomoId: 'ds-header-settings-button',
      label: 'Settings',
    },
    {
      key: ActiveSideCanvas.APP_SWITCHER,
      icon: 'apps',
      matomoId: 'ds-header-app-switcher-button',
      label: 'App switcher',
    },
  ];

  const utilitiesButtons = () => {
    let utilities: IUtilityButtonType[] = [];

    /**
     * Due to a11y
     */
    if (Array.isArray(extraUtilityActions) && extraUtilityActions.length > 0) {
      const extraUtilitiesIcons = extraUtilityActions.map((extraIcon) => ({
        icon: extraIcon.icon,
        onClickCallback: extraIcon.onClickCallback,
        onTouchStartCallback: extraIcon.onTouchStartCallback,
        type: ActiveSideCanvas.NONE,
        isActive: extraIcon.isActive,
        label: extraIcon.label,
        dataMatomoId: extraIcon.label,
        dataProjectMatomoId: extraIcon.dataProjectMatomoId,
      }));

      utilities = [...extraUtilitiesIcons];
    }

    for (const { key, icon, matomoId, label } of canvasButtonConfigs) {
      const buttonProps = utilityConfigProps?.[key]?.buttonProps;
      if (buttonProps?.isEnabled) {
        utilities.push({
          label: getTooltip(activeSideCanvas === ActiveSideCanvas.NONE, label, buttonProps.tooltip),
          type: key,
          icon,
          onClickCallback: buttonProps.onClick,
          onTouchStartCallback: buttonProps.onTouchStart,
          dataMatomoId: matomoId,
          dataProjectMatomoId: buttonProps.dataProjectMatomoId,
          disableDefaultBehavior: buttonProps.disableDefaultBehavior,
        });
      }
    }

    return utilities;
  };

  const utilitiesList = React.useMemo(
    () => utilitiesButtons(),
    [extraUtilityActions, utilityConfigProps, activeSideCanvas]
  );

  const isSelectedInternalButton = (type) => {
    if (Object.values(ActiveSideCanvas).includes(activeSideCanvas)) {
      return type === activeSideCanvas;
    }
  };

  const onUtilityAction = ({ event, type, onClickCallback, disableDefaultBehavior }) => {
    if (!disableDefaultBehavior && updateCanvasState) {
      if (
        type === ActiveSideCanvas.APP_SWITCHER ||
        type === ActiveSideCanvas.HELP ||
        type === ActiveSideCanvas.SETTINGS ||
        type === ActiveSideCanvas.SECOND_WINDOW
      ) {
        /**
         * Open or close side canvas depending on the current state
         */
        updateCanvasState(type);
      }
    }
    if (onClickCallback) {
      onClickCallback(event);
    }
  };

  const onCloseList = () => setIsListOpen(false);

  const getTooltipOrDropdownLabel = (type) => {
    let canvasState = false;

    if (activeSideCanvas === ActiveSideCanvas.NONE) {
      canvasState = false;
    }

    if (activeSideCanvas === type) {
      canvasState = isSideCanvasOpen;
    }

    return getTooltip(canvasState, DEFAULT_TOOLTIPS[type], utilityConfigProps?.[type]?.buttonProps?.tooltip);
  };

  return (
    <>
      {viewPortSize.width < 959 && utilitiesList.length > 1 ? (
        <>
          <Popover
            autoFocus={false}
            focusLock={false}
            overrides={{
              Body: {
                style: {
                  boxShadow: 'var(--epods--box-shadow-third-bottom)',
                  ...borderRadius('var(--epods--border-radius)'),
                },
              },
            }}
            showArrow={false}
            placement={PLACEMENT.bottomRight}
            mountNode={spanRef.current ?? undefined}
            ignoreBoundary
            isOpen={isListOpen}
            popoverMargin={8}
            size={size}
            onClick={() => setIsListOpen(!isListOpen)}
            onClickOutside={onCloseList}
            onEsc={onCloseList}
            inverted
            content={() => (
              <ul
                className={`d-flex flex-column m-0 p-0 ${css({ listStyleType: 'none' })}`}
                data-testid="open-utility-buttons-list"
              >
                {utilitiesList.map(({ label, icon, onClickCallback, type, disableDefaultBehavior }) => {
                  const itemLabel = getTooltipOrDropdownLabel(type);

                  return (
                    <li
                      className={
                        `m-xs py-xs px-s ` +
                        css({
                          border: 'var(--epods--list-item-transparent-border)',
                          ':hover': {
                            border: 'var(--epods--list-item-hover-border)',
                            backgroundColor: 'var(--epods--color-bg-visited)',
                            borderTopLeftRadius: 'var(--epods--border-radius)',
                            borderTopRightRadius: 'var(--epods--border-radius)',
                            borderBottomLeftRadius: 'var(--epods--border-radius)',
                            borderBottomRightRadius: 'var(--epods--border-radius)',
                          },
                        })
                      }
                      key={'' + type + label}
                      onClick={(event) => {
                        /**
                         * Used to close the dropdown list
                         */
                        setIsListOpen(false);
                        onUtilityAction({ type, event, onClickCallback, disableDefaultBehavior });
                      }}
                    >
                      <div className="d-flex align-items-center">
                        <MIcon icon={icon} size="medium" title={`menu ${icon} icon`} />
                        <span className="ml-xs">{itemLabel}</span>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          >
            <Button
              theme="tertiary-phantom"
              size={size}
              isSelected={isListOpen}
              overrides={{
                BaseButton: {
                  style: () => ({
                    ...iconWrapperStyle(size),
                  }),
                },
              }}
            >
              <MIcon icon="more_horiz" size="var(--epods--icon-medium)" />
            </Button>
          </Popover>
          <span ref={spanRef}></span>
        </>
      ) : (
        <div className={classname}>
          {utilitiesList.map(
            (
              {
                label,
                type,
                icon,
                onClickCallback,
                disableDefaultBehavior,
                onTouchStartCallback,
                isActive,
                dataMatomoId = '',
                dataProjectMatomoId,
              },
              index
            ) => {
              const tooltip = getTooltipOrDropdownLabel(type);
              const buttonRef = buttonRefMap[type];

              return (
                <span ref={buttonRef} key={getButtonKey(type, label, index)}>
                  <Tooltip content={tooltip} placement={PLACEMENT.bottomRight} ignoreBoundary key={'' + type + label}>
                    <Button
                      data-testid={label}
                      className={iconContainerClassname}
                      isSelected={isActive ? isActive() : isSelectedInternalButton(type)}
                      onClick={(event) => {
                        onUtilityAction({ type, event, onClickCallback, disableDefaultBehavior });
                      }}
                      onTouchStart={onTouchStartCallback}
                      /**
                       * Browser throws an warning camel case is used
                       */
                      data-matomo-ds-utility-button={dataMatomoId}
                      /**
                       * Browser throws an warning camel case is used
                       */
                      data-matomo-project-utility-button={dataProjectMatomoId}
                      data-id={label}
                      key={'' + type + label}
                      tabIndex={0}
                      theme="tertiary-phantom"
                      aria-label={label}
                      /**
                       * Used only for header buttons. All the header buttons different width & height
                       */
                      overrides={{
                        BaseButton: {
                          style: () => ({
                            ...iconWrapperStyle(size),
                          }),
                        },
                      }}
                      endEnhancer={<MIcon icon={icon} size="var(--epods--icon-medium)" />}
                    />
                  </Tooltip>
                </span>
              );
            }
          )}
        </div>
      )}
    </>
  );
};

// export default Utilities;
