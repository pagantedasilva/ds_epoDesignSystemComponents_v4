import React from "react"

import { useStyletron } from '../../../Themes';

import { ActiveSideCanvas, IActiveCanvas, IUtilities, IUtilityButtonType } from "../types";
import { iconWrapperStyle } from "../styles";
import { MIcon } from "../../Icon";
import { Button } from "../../Button";
import { PriorityContainer } from "../../Priority-container";
import ToggleDropdownButton from '../../Priority-container/Components/ToggleDropdownButton';
import { ButtonGroup } from "../../Button-group";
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
    const classname = " d-flex align-items-center " + (utilitiesContainerClassName.length > 0 ? " " + utilitiesContainerClassName : "");
    const iconContainerClassname = " d-flex align-items-center justify-content-center " + css({
        ':hover': {
            cursor: 'pointer'
        },
        ...iconWrapperStyle(size)
    });

    const utilitiesButtons = React.useMemo(() => {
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
            }));

            utilities =  [...extraUtilitiesIcons];
        }

        if (enable2ndWindow) {
            utilities = [...utilities, { label: '2nd window', type: ActiveSideCanvas.SECOND_WINDOW, icon: 'window_expand', onClickCallback: onClickEnable2ndWindow }]
        }

        if (enableHelp) {
            utilities = [...utilities, { label: 'Help', type: ActiveSideCanvas.HELP, icon: 'help', onClickCallback: onClickEnableHelp }]
        }

        if (enableSettings) {
            utilities = [...utilities, { label: 'Settings', type: ActiveSideCanvas.SETTINGS, icon: 'settings', onClickCallback: onClickEnableSettings }]
        }

        if (enableAppSwitcher) {
            utilities = [...utilities, { label: 'App switcher', type: ActiveSideCanvas.APP_SWITCHER, icon: 'apps', onClickCallback: onClickEnableAppSwitcher }]
        }

        return utilities;
    }, [enableAppSwitcher, enableSettings, enableHelp, enable2ndWindow, extraUtilityActions]);

    const isSelectedInternalButton = (type) => {
        if (Object.values(ActiveSideCanvas).includes(activeSideCanvas)) {
            return type === activeSideCanvas;
        }
    };

    // return <PriorityContainer
    //     containerClassName="flex-grow-1"    
    //     minWidth="0"
    //     dropdown={({ dropdownItems }) => <ToggleDropdownButton children={dropdownItems} size="default" />}
    // >
    //     {/* <ButtonGroup mode="radio" theme="tertiary" className={classname}> */}
    //     {/* <div className={classname}> */}
    //         {utilitiesButtons.map(({ type, icon, onClickCallback, isActive }) => {
    //             return <Button className={iconContainerClassname}
    //                 isSelected={isActive ? isActive() : isSelectedInternalButton(type)}
    //                 onClick={(event) => {
    //                     onClickCallback && onClickCallback(event);
    //                 }}
    //                 theme="tertiary-phantom"
    //                 endEnhancer={() => <MIcon
    //                     icon={icon}
    //                     size="var(--epods--icon-size-small)"
    //                     color="var(--epods--color-text-primary)"
    //                     title="menu icon"
    //                     className={classname}
    //                 />}
    //             />
    //         })}
    //     {/* </div> */}
    //     {/* </ButtonGroup> */}
    // </PriorityContainer>

     // className={css({ display: 'none' })}

    return <>
        <DropdownButton
            className={css({ display: 'var(--epods--header-utility-dropdown-button-display) !important' })}
            icon={''}
            iconChevron='more_horiz'
            theme="tertiary-phantom"
            aria-label="open utility buttons list"
            styleListContainer={{
                width: '220px',
            }}
            onItemSelect={selectedItem => {
                const { item: { onClickCallback }} = selectedItem;
                if (onClickCallback) {
                    onClickCallback();
                }
            }}
            items={utilitiesButtons.map(({ label, icon, onClickCallback, type, isActive }) => {
                return { label, icon, type, onClickCallback, isActive }
            })}
        />
        <div className={classname}>
            {utilitiesButtons.map(({ type, icon, onClickCallback, isActive }, index) => {
                return <Button className={iconContainerClassname}
                    style={{
                        order: `${utilitiesButtons.length} - ${index}`
                    }}
                    isSelected={isActive ? isActive() : isSelectedInternalButton(type)}
                    onClick={(event) => {
                        onClickCallback && onClickCallback(event);
                    }}
                    // tabIndex={utilitiesButtons.length - index - 1}
                    tabIndex={0}
                    theme="tertiary-phantom"
                    arial-label={`${icon} label`}
                    endEnhancer={() => <MIcon
                        icon={icon}
                        size="var(--epods--icon-size-small)"
                        color="var(--epods--color-text-primary)"
                        title="menu icon"
                        className={classname}
                    />}
                />
            })}
        </div>
    </>
}

export default Utilities;