/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const OfflinePin = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="OfflinePinIcon" ref={ref} {...props}>
        <path d="M219.94 212.90L362.88 355.84L333.01 385.92L219.94 272.85L179.2 314.24L149.33 284.16zM362.88 128V171.09H149.12V128zM256 468.90C372.90 468.90 468.90 372.90 468.90 256S372.90 43.09 256 43.09S43.09 139.09 43.09 256S139.09 468.90 256 468.90M256 468.90" />
      </SvgIcon>
    );
  })
);

OfflinePin.displayName = 'OfflinePin';

export { OfflinePin };
export type { IconComponentProps } from '../types';
