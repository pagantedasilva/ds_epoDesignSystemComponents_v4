/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const NotificationsPaused = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="NotificationsPausedIcon" ref={ref} {...props}>
        <path d="M308.90 307.94V345.92H203.09V307.94H261.97L203.09 234.98V197.01H308.90V234.98H250.02zM384 176.10L427.09 133.01V112.10H84.90V133.01L128 176.10V281.92C128 346.98 162.98 402.02 224 416.96V431.89C224 450.02 238.08 463.89 256 463.89S288 450.02 288 431.89V416.96C349.01 402.02 384 346.98 384 281.92zM256 48.10A42.66 42.66 0 0 0 212.90 89.92H299.09C299.09 67.09 279.04 48.10 256 48.10M256 48.10" />
      </SvgIcon>
    );
  })
);

NotificationsPaused.displayName = 'NotificationsPaused';

export { NotificationsPaused };
export type { IconComponentProps } from '../types';
