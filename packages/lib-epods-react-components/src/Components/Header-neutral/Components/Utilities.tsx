import React from "react"

import { useStyletron } from '../../../Themes';

import { ActiveSideCanvas, IActiveCanvas, IUtilities, IUtilityButtonType } from "../types";
import { iconWrapperStyle } from "../styles";
import { MIcon } from "../../Icon";
import { Button } from "../../Button";
import { DropdownButton } from "../../Dropdown-button";

const Utilities: React.FunctionComponent<IUtilities & IActiveCanvas> = ({
    size,
    enableAppSwitcher, onClickEnableAppSwitcher,
    enableSettings,
    onClickEnableSettings,
    enableHelp,
    onClickEnableHelp,
    enable2ndWindow,
    onClickEnable2ndWindow,
    utilitiesContainerClassName = "",
    extraUtilityActions,
    activeSideCanvas,
}) => {
    const [css]: any = useStyletron();
    const classname = css({
        display: 'var(--epods--header-utility-container-buttons-display)'
    }) + " align-items-center " + (utilitiesContainerClassName.length > 0 ? " " + utilitiesContainerClassName : "");
    const iconContainerClassname = " d-flex align-items-center justify-content-center " + css({
        ':hover': {
            cursor: 'pointer'
        },
        ...iconWrapperStyle(size),
        marginRight: 'var(--epods--space-inset-xs2)',
    });

    console.log('extraUtilityActions', extraUtilityActions);

    const utilitiesButtons = () => {
        let utilities: IUtilityButtonType[] = [];

        /**
         * Due to a11y
         */
        if (Array.isArray(extraUtilityActions) && extraUtilityActions.length > 0) {
            const extraUtilitiesIcons = extraUtilityActions.map(extraIcon => ({
                icon: extraIcon.icon,
                onClickCallback: extraIcon.onClickCallback,
                type: extraIcon.type,
                isActive: extraIcon.isActive,
                label: extraIcon.label,
                dataMatomoId: extraIcon.dataMatomoId,
                matomoId: extraIcon.matomoId
            }));

            utilities = [...extraUtilitiesIcons];
        }

        if (enable2ndWindow) {
            utilities = [...utilities, { 
                label: '2nd window', 
                type: ActiveSideCanvas.SECOND_WINDOW, 
                icon: 'window_expand', 
                onClickCallback: onClickEnable2ndWindow,
                matomoId: 'ds-header-second-window-button',
                dataMatomoId: ""
            }]
        }

        if (enableHelp) {
            utilities = [...utilities, { 
                label: 'Help', 
                type: ActiveSideCanvas.HELP, 
                icon: 'help', 
                onClickCallback: onClickEnableHelp,
                matomoId: 'ds-header-help-button',
                dataMatomoId: ""
            }]
        }

        if (enableSettings) {
            utilities = [...utilities, { 
                label: 'Settings', 
                type: ActiveSideCanvas.SETTINGS, 
                icon: 'settings', 
                onClickCallback: onClickEnableSettings,
                matomoId: 'ds-header-settings-button',
                dataMatomoId: ""
            }]
        }

        if (enableAppSwitcher) {
            utilities = [...utilities, { 
                label: 'App switcher', 
                type: ActiveSideCanvas.APP_SWITCHER, 
                icon: 'apps', 
                onClickCallback: onClickEnableAppSwitcher,
                matomoId: 'ds-header-app-switcher-button',
                dataMatomoId: ""
            }]
        }

        console.log('utilities', utilities);

        return utilities;
    };

    const isSelectedInternalButton = (type) => {
        if (Object.values(ActiveSideCanvas).includes(activeSideCanvas)) {
            return type === activeSideCanvas;
        }
    };

    return <>
        <DropdownButton
            className={css({
                display: 'var(--epods--header-utility-dropdown-button-display) !important',
                ...iconWrapperStyle(size),
                alignItems: 'center',
            })}
            buttonOverrides={{
                BaseButton: {
                    style: () => ({
                        ...iconWrapperStyle(size),
                    })
                }
            }}
            size={size}
            iconChevron=''
            theme="tertiary-phantom"
            aria-label="open utility buttons list"
            styleListContainer={{
                width: '220px',
            }}
            onItemSelect={selectedItem => {
                const { item: { onClickCallback } } = selectedItem;
                if (onClickCallback) {
                    onClickCallback();
                }
            }}
            items={utilitiesButtons().map(({ label, icon, onClickCallback, type, isActive }) => {
                return { label, icon, type, onClickCallback, isActive }
            })}
        >
            <MIcon
                icon="more_horiz"
                size="var(--epods--icon-medium)"
            />
        </DropdownButton>
        <div className={classname}>
            {utilitiesButtons().map(({ type, icon, onClickCallback, isActive, matomoId, dataMatomoId = '' }, index) => {
                console.log('matomoId', matomoId);
                console.log('dataMatomoId', dataMatomoId);

                return <Button className={iconContainerClassname}
                    isSelected={isActive ? isActive() : isSelectedInternalButton(type)}
                    onClick={(event) => {
                        onClickCallback && onClickCallback(event);
                    }}
                    id={matomoId}
                    data-matomoUtilityButtonName={dataMatomoId}
                    key={""+type+index}
                    tabIndex={0}
                    theme="tertiary-phantom"
                    arial-label={`${icon} label`}
                    /**
                     * Used only for header buttons. All the header buttons different width & height
                     */
                    overrides={{
                        BaseButton: {
                            style: () => ({
                                ...iconWrapperStyle(size),
                            })
                        }
                    }}
                    endEnhancer={() => <MIcon
                        icon={icon}
                        size="var(--epods--icon-medium)"
                        title={`menu ${icon} icon`}
                    />}
                />
            })}
        </div>
    </>
}

export default Utilities;