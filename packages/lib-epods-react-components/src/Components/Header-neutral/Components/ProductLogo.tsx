import React from "react"
import { IProductLogo } from "../types";
import { iconWrapperStyle } from "../styles";

import { useStyletron } from '../../../Themes';

const ProductLogo: React.FunctionComponent<IProductLogo> = ({ size, productLogoSource, productLogoClassname ="", productLogoAsSVG }) => {
    const [css]: any = useStyletron();
    const classname = " d-flex align-items-center justify-content-center" + (productLogoClassname.length > 0 ? " " + productLogoClassname : "");

    return <div className={css({
        ...iconWrapperStyle(size)
    }) + classname}>
        {productLogoAsSVG ? productLogoAsSVG : <img src={productLogoSource} />}
    </div>;
}

export default ProductLogo;