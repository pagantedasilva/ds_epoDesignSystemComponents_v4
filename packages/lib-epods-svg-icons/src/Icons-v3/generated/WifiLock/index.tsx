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
        <path d="M468.90 171.09V203.09C468.90 221.01 455.04 235.09 436.90 235.09C418.98 235.09 404.90 221.01 404.90 203.09V171.09zM491.09 171.09A21.33 21.33 0 0 0 512 148.90V64C512 52.05 503.04 43.09 491.09 43.09H384A20.48 20.48 0 0 0 363.09 64V148.90A21.33 21.33 0 0 0 384 171.09V203.09A53.33 53.33 0 0 0 436.90 256A54.18 54.18 0 0 0 491.09 203.09zM436.90 308.90A105.38 105.38 0 0 1 331.09 203.09V142.08L256 43.09L0 384A420.26 420.26 0 0 0 256 468.90C352 468.90 440.96 437.97 512 384L455.04 308.05Q446.08 309.12 436.90 308.90M436.90 308.90" />
      </SvgIcon>
    );
  })
);

WifiLock.displayName = 'WifiLock';

export { WifiLock };
export type { IconComponentProps } from '../types';
