import React from "react"
import { IProductLogo } from "../types";
import { dividerStyle } from "../styles";

import { useStyletron } from '../../../Themes';

const HeaderDivider: React.FunctionComponent<IProductLogo> = () => {
    const [css]: any = useStyletron();

    return <div className={css({...dividerStyle})}></div>;
}

export default HeaderDivider;