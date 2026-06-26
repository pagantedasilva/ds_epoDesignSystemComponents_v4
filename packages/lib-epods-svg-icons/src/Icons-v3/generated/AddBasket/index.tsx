/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const AddBasket = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="AddBasketIcon" ref={ref} {...props}>
        <path d="M366.93 320H469.33C475.73 320 480 317.86 484.26 315.73C488.53 311.46 490.66 307.20 490.66 300.80L465.06 198.4C458.66 181.33 454.4 164.26 450.13 147.20L435.20 96.00C433.06 85.33 428.8 78.93 420.26 72.53C413.86 66.13 405.33 64.00 394.66 64.00H117.33C106.66 64.00 98.13 66.13 89.60 72.53C83.20 78.93 76.80 87.46 74.66 96.00L21.33 294.40V298.66C21.33 305.06 23.46 309.33 27.73 313.6S36.26 320 42.66 320H145.06L236.8 460.8Q238.72 462.50 241.06 464L245.33 467.2C249.6 469.33 251.73 469.33 256 469.33Q259.62 468.90 261.76 468.05Q263.25 467.2 264.53 467.2C268.8 465.06 270.93 462.93 273.06 460.8zM320 320L256 413.86L192 320zM270.93 177.06H320V209.06H270.93V256H238.93V206.93H192V174.93H238.93V128H270.93zM270.93 177.06" />
      </SvgIcon>
    );
  })
);

AddBasket.displayName = 'AddBasket';

export { AddBasket };
export type { IconComponentProps } from '../types';
