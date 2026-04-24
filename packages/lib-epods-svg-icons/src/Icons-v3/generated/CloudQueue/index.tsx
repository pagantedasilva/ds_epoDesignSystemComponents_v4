/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const CloudQueue = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="CloudQueueIcon" ref={ref} {...props}>
        <path d="M407.75 128.29C442.73 128.29 471.75 157.31 471.75 192.29S442.73 256.29 407.75 256.29H375.75V267.39A117.33 117.33 0 0 1 145.77 299.39H130.84A85.33 85.33 0 0 1 45.93 213.20C45.93 166.27 83.91 128.29 130.84 128.29zM415.85 298.32A106.66 106.66 0 0 0 407.75 85.20H130.84A127.57 127.57 0 0 0 116.76 340.35A160 160 0 0 0 415.85 298.32M415.85 298.32" />
      </SvgIcon>
    );
  })
);

CloudQueue.displayName = 'CloudQueue';

export { CloudQueue };
export type { IconComponentProps } from '../types';
