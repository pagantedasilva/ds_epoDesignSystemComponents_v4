import React from 'react';

import { useStyletron } from '../../../Themes';

import { ActiveSideCanvas, IUtilities, IUtilityButtonType, TooltipType } from '../types';
import { iconWrapperStyle } from '../styles';
import { MIcon } from '../../Icon';
import { Button } from '../../Button';
import { PLACEMENT } from 'baseui/popover';
import { Tooltip } from '../../Tooltip';
import useScreenSize from '../../../Utilities/hooks/useScreenSize';
import { FloatingDropdownMenu, IMenuItem } from '../../Floating-ui';
import { AiStarsGradient } from './AiStarsGradient';

const SPACE_INSET_XS = 'var(--epods--space-inset-xs)';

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

/** The AI utility uses a gradient icon, so it needs its own rendering branch. */
const renderUtilityIcon = (type: ActiveSideCanvas, icon: string, size = 'medium') => {
  return type === ActiveSideCanvas.AI ? <AiStarsGradient size={size} /> : <MIcon icon={icon} size={size} />;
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
  const [css] = useStyletron();
  const viewPortSize = useScreenSize();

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
      key: ActiveSideCanvas.AI,
      icon: 'ai_stars',
      matomoId: 'ds-header-ai-button',
      label: 'AI',
    },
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

  const CANVAS_BACKED_BUTTONS = new Set(canvasButtonConfigs.map(({ key }) => key));

  const DEFAULT_TOOLTIPS = Object.fromEntries(
    canvasButtonConfigs.map(({ key, label }) => [
      key,
      getTooltip(false, label, utilityConfigProps?.[key]?.buttonProps?.tooltip),
    ])
  ) as Record<ActiveSideCanvas, string>;

  const utilitiesButtons = (): IUtilityButtonType[] => {
    const extraUtilities: IUtilityButtonType[] = (extraUtilityActions ?? []).map((extraIcon) => ({
      icon: extraIcon.icon,
      onClickCallback: extraIcon.onClickCallback,
      onTouchStartCallback: extraIcon.onTouchStartCallback,
      type: ActiveSideCanvas.NONE,
      isActive: extraIcon.isActive,
      label: extraIcon.label,
      tooltip: extraIcon.tooltip,
      dataMatomoId: extraIcon.label,
      dataProjectMatomoId: extraIcon.dataProjectMatomoId,
    }));

    const canvasUtilities: IUtilityButtonType[] = canvasButtonConfigs.flatMap(({ key, icon, matomoId, label }) => {
      const buttonProps = utilityConfigProps?.[key]?.buttonProps;
      if (!buttonProps?.isEnabled) return [];

      return [
        {
          label: getTooltip(activeSideCanvas === ActiveSideCanvas.NONE, label, buttonProps.tooltip),
          type: key,
          icon,
          onClickCallback: buttonProps.onClick,
          onTouchStartCallback: buttonProps.onTouchStart,
          dataMatomoId: matomoId,
          dataProjectMatomoId: buttonProps.dataProjectMatomoId,
          disableDefaultBehavior: buttonProps.disableDefaultBehavior,
          isActive: buttonProps.isActive,
        },
      ];
    });

    return [...extraUtilities, ...canvasUtilities];
  };

  const utilitiesList = React.useMemo(
    () => utilitiesButtons(),
    [extraUtilityActions, utilityConfigProps, activeSideCanvas]
  );

  const isSelectedInternalButton = (type: ActiveSideCanvas) => type === activeSideCanvas;

  const onUtilityAction = ({ event, type, onClickCallback, disableDefaultBehavior }) => {
    if (!disableDefaultBehavior && updateCanvasState && CANVAS_BACKED_BUTTONS.has(type)) {
      updateCanvasState(type);
    }
    onClickCallback?.(event);
  };

  const getTooltipOrDropdownLabel = (type: ActiveSideCanvas, itemTooltip?: TooltipType, fallbackLabel?: string) => {
    if (type === ActiveSideCanvas.NONE) {
      return getTooltip(false, fallbackLabel ?? '', itemTooltip);
    }

    const buttonProps = utilityConfigProps?.[type]?.buttonProps;
    const canvasState = buttonProps?.isActive ? buttonProps.isActive() : activeSideCanvas === type && isSideCanvasOpen;
    return getTooltip(canvasState, DEFAULT_TOOLTIPS[type], buttonProps?.tooltip);
  };

  const dropdownItems: IMenuItem[] = utilitiesList.map((utility, index) => ({
    id: index,
    label: getTooltipOrDropdownLabel(utility.type, utility.tooltip, utility.label),
    icon: renderUtilityIcon(utility.type, utility.icon, 'medium'),
  }));

  return (
    <>
      {viewPortSize.width < 959 && utilitiesList.length > 1 ? (
        <FloatingDropdownMenu
          items={dropdownItems}
          buttonComponentStyles={{ border: 'var(--epods--list-item-transparent-border)' }}
          stylesOverrides={{
            ulStyles: {
              minWidth: 'auto',
              padding: 'var(--epods--space-inset-s)',
            },
            ulListWrapperStyles: {
              display: 'flex',
              flexDirection: 'column',
              gap: SPACE_INSET_XS,
            },

            menuItemRootStyles: {
              paddingTop: SPACE_INSET_XS,
              paddingBottom: SPACE_INSET_XS,
            },
            menuItemLabelStyles: {
              fontWeight: 'var(--epods--text-regular-font-weight)',
            },
          }}
          buttonComponent={(isOpen) => (
            <Button
              theme="tertiary-phantom"
              size={size}
              isSelected={isOpen}
              aria-label="More utilities"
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
          )}
          onClick={({ event, item }) => {
            const utility = utilitiesList[Number(item.id)];
            if (!utility) return;
            const { type, onClickCallback, disableDefaultBehavior } = utility;
            onUtilityAction({
              type,
              event,
              onClickCallback,
              disableDefaultBehavior,
            });
          }}
        />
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
                tooltip: itemTooltip,
              },
              index
            ) => {
              const tooltip = getTooltipOrDropdownLabel(type, itemTooltip, label);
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
                      endEnhancer={renderUtilityIcon(type, icon)}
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
