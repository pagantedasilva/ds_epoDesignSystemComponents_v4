/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const WifiLock = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="WifiLockIcon" ref={ref} {...props}>
        <path d="M468.89 171.09V203.09C468.89 221.01 455.03 235.09 436.89 235.09C418.97 235.09 404.89 221.01 404.89 203.09V171.09zM491.08 171.09A21.33 21.33 0 0 0 511.99 148.90V63.99C511.99 52.05 503.03 43.09 491.08 43.09H383.99A20.48 20.48 0 0 0 363.08 63.99V148.90A21.33 21.33 0 0 0 383.99 171.09V203.09A53.33 53.33 0 0 0 436.89 255.99A54.18 54.18 0 0 0 491.08 203.09zM436.89 308.90A105.38 105.38 0 0 1 331.08 203.09V142.07L255.99 43.09L-0.00 383.99A420.26 420.26 0 0 0 255.99 468.90C351.99 468.90 440.95 437.97 511.99 383.99L455.03 308.05Q446.07 309.11 436.89 308.90M436.89 308.90" />
      </SvgIcon>
    );
  })
);

WifiLock.displayName = 'WifiLock';

export { WifiLock };
export type { IconComponentProps } from '../types';
