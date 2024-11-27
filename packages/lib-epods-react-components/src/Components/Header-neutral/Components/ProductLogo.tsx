import React from 'react';
import { IProductLogo } from '../types';
import { iconWrapperStyle } from '../styles';
import { Tooltip } from '../../Tooltip';

import { useStyletron } from '../../../Themes';
import useScreenSize from '../../../Utilities/hooks/useScreenSize';

const RenderProductLogo = (props) => {
  const [css]: any = useStyletron();

  return <div
    className={
      css({
        ...iconWrapperStyle(props.size),
      }) + props.classname
    }
  >
    {props.productLogoContainer}
  </div>
}

const ProductLogo: React.FunctionComponent<IProductLogo> = ({
  size,
  productLogoClassname = '',
  productLogoContainer,
  tooltipProductLogo = 'aa',
  tooltipPlacement = 'bottom',
  showProductLogoTooltipWhenViewportWidthHas = 1280,
}) => {
  const classname =
    ' d-flex align-items-center justify-content-center' +
    (productLogoClassname.length > 0 ? ' ' + productLogoClassname : '');
  const [css]: any = useStyletron();

  let tooltipContent = '';
  const viewPortSize = useScreenSize();

  if (viewPortSize.width < showProductLogoTooltipWhenViewportWidthHas) {
    tooltipContent = tooltipProductLogo;
  }

  if (viewPortSize.width < showProductLogoTooltipWhenViewportWidthHas) {
    return (
      <Tooltip content={tooltipContent} placement={tooltipPlacement}>
        <span>
          <RenderProductLogo size={size} classname={classname} productLogoContainer={productLogoContainer} />
        </span>
      </Tooltip>
    );
  }

  return <RenderProductLogo size={size} classname={classname} productLogoContainer={productLogoContainer} />;
};

export default ProductLogo;
