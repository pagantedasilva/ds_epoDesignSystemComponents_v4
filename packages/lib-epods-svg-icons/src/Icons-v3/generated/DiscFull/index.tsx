/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const DiscFull = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="DiscFullIcon" ref={ref} {...props}>
        <path d="M212.90 212.90C235.94 212.90 256 232.96 256 256S235.94 299.09 212.90 299.09A43.09 43.09 0 0 1 212.90 213.12M212.90 427.30C307.2 427.09 384 349.86 384 256S307.2 84.90 212.90 84.90A170.66 170.66 0 0 0 43.09 256A170.66 170.66 0 0 0 212.90 427.09M427.09 363.09H468.90V256H427.09zM427.09 171.09V212.90H468.90V171.09zM427.09 171.09" />
      </SvgIcon>
    );
  })
);

DiscFull.displayName = 'DiscFull';

export { DiscFull };
export type { IconComponentProps } from '../types';
