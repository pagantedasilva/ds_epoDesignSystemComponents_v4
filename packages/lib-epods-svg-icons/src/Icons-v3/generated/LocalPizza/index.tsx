/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const LocalPizza = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="LocalPizzaIcon" ref={ref} {...props}>
        <path d="M256 191.99C279.04 191.99 299.09 212.05 299.09 235.09A43.09 43.09 0 0 1 213.12 235.09C213.12 212.05 232.96 191.99 256 191.99M148.90 363.09C148.90 340.05 168.96 319.99 192 319.99S235.09 340.05 235.09 363.09A43.09 43.09 0 0 1 149.12 363.09M256 468.90C331.94 468.90 401.06 436.05 448 383.99L256 43.09L64 383.99A256 256 0 0 0 256 468.90M256 468.90" />
      </SvgIcon>
    );
  })
);

LocalPizza.displayName = 'LocalPizza';

export { LocalPizza };
export type { IconComponentProps } from '../types';
