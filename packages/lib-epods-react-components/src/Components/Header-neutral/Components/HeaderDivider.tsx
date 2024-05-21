import React from "react"
import { IDividerHeader } from "../types";
import { dividerStyle } from "../styles";

import { useStyletron } from '../../../Themes';

const HeaderDivider: React.FunctionComponent<IDividerHeader> = (props) => {
    const [css]: any = useStyletron();

    return <div className={css({...dividerStyle(props)})}></div>;
}

export default HeaderDivider;