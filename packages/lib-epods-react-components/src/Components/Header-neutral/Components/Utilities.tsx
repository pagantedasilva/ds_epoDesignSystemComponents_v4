import React from "react"

import { useStyletron } from '../../../Themes';

import { IUtilities, IUtilityButtonType } from "../types";
import { iconWrapperStyle } from "../styles";
import { MIcon } from "../../Icon";
import { contentSideBarScrollable } from "src/Components/SidebarLegacy/storybook/2-sideBar-data";

const Utilities: React.FunctionComponent<IUtilities> = ({
    size,
    enableAppSwitcher, onClickEnableAppSwitcher,
    enableSettings,
    onClickEnableSettings,
    enableHelp,
    onClickEnableHelp,
    enable2ndWindow,
    onClickEnable2ndWindow,
    utilitiesContainerClassName = "",
    extraUtilityActions
    }) => {

    const [css]: any = useStyletron();
    const classname = " d-flex align-items-center flex-row-reverse" + (utilitiesContainerClassName.length > 0 ? " " + utilitiesContainerClassName : "");
    const iconContainerClassname = " d-flex align-items-center justify-content-center " + css({
        ':hover': {
            cursor: 'pointer'
        },
        ...iconWrapperStyle(size)
    });

    const utilitiesButtons = React.useMemo(() => {
        let utilities: IUtilityButtonType[] = [];

        if (enableAppSwitcher) {
            utilities = [...utilities, { icon: 'apps', onClickCallback: onClickEnableAppSwitcher }]
        }

        if (enableSettings) {
            utilities = [...utilities, { icon: 'settings', onClickCallback: onClickEnableSettings }]
        }

        if (enableHelp) {
            utilities = [...utilities, { icon: 'help', onClickCallback: onClickEnableHelp }]
        }

        if (enable2ndWindow) {
            utilities = [...utilities, { icon: 'window_expand', onClickCallback: onClickEnable2ndWindow }]
        }

        if (Array.isArray(extraUtilityActions) && extraUtilityActions.length > 0) {
            const extraUtilitiesIcons = extraUtilityActions.map(extraIcon => ({
                    icon: extraIcon.icon,
                    onClickCallback: extraIcon.onClickCallback
            }));

            return [...utilities, ...extraUtilitiesIcons];
        }

        return utilities;
    }, [enableAppSwitcher, enableSettings, enableHelp, enable2ndWindow]);

    return <div className={classname}>
        {utilitiesButtons.map(({ icon, onClickCallback }) => {
            return <div className={iconContainerClassname}
                onClick={(event) => {
                    onClickCallback && onClickCallback(event)
                }}>
                <MIcon
                    icon={icon}
                    size="var(--epods--icon-size-small)"
                    color="var(--epods--color-text-primary)"
                    title="menu icon"
                    className={classname}
                />
            </div>
        })}
    </div>
}

export default Utilities;