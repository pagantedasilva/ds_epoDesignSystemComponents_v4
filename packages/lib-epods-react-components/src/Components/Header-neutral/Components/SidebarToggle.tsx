import React from "react"

import { useStyletron } from '../../../Themes';

import { Menu } from '../../../Icons/Menu'
import { ISidebarToggle } from "../types";
import { iconWrapperStyle } from "../styles";
import { MIcon } from "../../Icon";

const SidebarToggle: React.FunctionComponent<ISidebarToggle> = ({ size, onClickSidebarToggle, sidebarToggleClassName = "" }) => {
    const [css]: any = useStyletron();
    const classname = " d-flex align-items-center justify-content-center" + (sidebarToggleClassName.length > 0 ? " " + sidebarToggleClassName : "");
    
    return <div className={css({
        ...iconWrapperStyle(size)
    }) + classname}
        onClick={(event) => onClickSidebarToggle && onClickSidebarToggle(event)}>
        <MIcon
            icon="menu"
            size="var(--epods--icon-size-small)"
            color="var(--epods--color-text-primary)"
            title="menu icon"
            className={classname}
        />
    </div>;
}

export default SidebarToggle;