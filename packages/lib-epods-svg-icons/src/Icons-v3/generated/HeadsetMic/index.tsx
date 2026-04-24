/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const HeadsetMic = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="HeadsetMicIcon" ref={ref} {...props}>
        <path d="M256 491.09A192 192 0 0 0 448 299.09V84.90C448 49.92 418.98 20.90 384 20.90H256V64H404.90V84.90H320V256H404.90V299.09C404.90 381.86 339.2 448 256 448S107.09 381.86 107.09 299.09V256H192V84.90H128C93.01 84.90 64 113.92 64 148.90V299.09A192 192 0 0 0 256 491.09M256 491.09" />
      </SvgIcon>
    );
  })
);

HeadsetMic.displayName = 'HeadsetMic';

export { HeadsetMic };
export type { IconComponentProps } from '../types';
