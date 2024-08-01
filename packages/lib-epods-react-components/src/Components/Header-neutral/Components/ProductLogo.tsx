import React from 'react';
import { IProductLogo } from '../types';
import { iconWrapperStyle } from '../styles';
import { Tooltip } from '../../Tooltip';

import { useStyletron } from '../../../Themes';
import useScreenSize from '../../../Utilities/hooks/useScreenSize';

const ProductLogo: React.FunctionComponent<IProductLogo> = ({
  size,
  productLogoClassname = '',
  productLogoContainer,
  tooltipProductLogo = '',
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

  return (
    <>
      <Tooltip content={tooltipContent} placement={tooltipPlacement}>
        <div
          className={
            css({
              ...iconWrapperStyle(size),
            }) + classname
          }
        >
          {productLogoContainer}
        </div>
      </Tooltip>
    </>
  );
};

export default ProductLogo;
