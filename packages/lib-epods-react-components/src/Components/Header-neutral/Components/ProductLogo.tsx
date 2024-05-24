import React from "react"
import { IProductLogo } from "../types";
import { iconWrapperStyle } from "../styles";
import { Tooltip } from '../../Tooltip';

import { useStyletron } from '../../../Themes';

const ProductLogo: React.FunctionComponent<IProductLogo> = ({ size, productLogoClassname = "", productLogoContainer, tooltipProductLogo }) => {
    const classname = " d-flex align-items-center justify-content-center" + (productLogoClassname.length > 0 ? " " + productLogoClassname : "");
    const [css]: any = useStyletron();

    return <Tooltip content={tooltipProductLogo} placement="bottom">
        <div className={css({
            ...iconWrapperStyle(size)
        }) + classname}>{productLogoContainer}</div>
    </Tooltip >
}

export default ProductLogo;