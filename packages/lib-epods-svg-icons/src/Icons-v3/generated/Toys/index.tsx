/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Toys = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ToysIcon" ref={ref} {...props}>
        <path d="M256 256C256 192 203.09 139.09 139.09 139.09S20.90 192 20.90 256zM256 256C192 256 139.09 308.90 139.09 372.90S192 491.09 256 491.09zM256 256C320 256 372.90 203.09 372.90 139.09S320 20.90 256 20.90zM256 256C256 320 308.90 372.90 372.90 372.90S491.09 320 491.09 256zM256 256" />
      </SvgIcon>
    );
  })
);

Toys.displayName = 'Toys';

export { Toys };
export type { IconComponentProps } from '../types';
