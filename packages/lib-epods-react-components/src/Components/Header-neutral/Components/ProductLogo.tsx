import React from 'react';
import { IProductLogo } from '../types';
import { productLogoIconWrapperStyles } from '../styles';
import { Tooltip } from '../../Tooltip';

import { useStyletron } from '../../../Themes';
import useScreenSize from '../../../Utilities/hooks/useScreenSize';

const RenderProductLogo = (props) => {
  const [css]: any = useStyletron();
  return (
    <div data-testid="header-product-logo-container" className={css(productLogoIconWrapperStyles) + props.classname}>
      {props.productLogoContainer}
    </div>
  );
};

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

  const viewPortSize = useScreenSize();
  const shouldDisplayTooltip = viewPortSize.width < showProductLogoTooltipWhenViewportWidthHas;

  return shouldDisplayTooltip ? (
    <Tooltip content={tooltipProductLogo} placement={tooltipPlacement}>
      <span
        tabIndex={0} // NOSONAR: S6845 - the product logo must be keyboard-focusable so its tooltip is reachable; role="img" + aria-label expose an accessible name.
        role="img"
        aria-label={tooltipProductLogo}
        className="focus-ring rounded"
      >
        <RenderProductLogo size={size} classname={classname} productLogoContainer={productLogoContainer} />
      </span>
    </Tooltip>
  ) : (
    <RenderProductLogo size={size} classname={classname} productLogoContainer={productLogoContainer} />
  );
};

export default ProductLogo;
