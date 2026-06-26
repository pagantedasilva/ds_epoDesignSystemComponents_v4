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
        <path d="M308.90 302.93V340.90H203.09V302.93H261.97L203.09 229.97V192H308.90V229.97H250.02zM384 171.09L427.09 128V107.09H84.90V128L128 171.09V276.90C128 341.97 162.98 397.01 224 411.94V426.88C224 445.01 238.08 458.88 256 458.88S288 445.01 288 426.88V411.94C349.01 397.01 384 341.97 384 276.90zM256 43.09A42.66 42.66 0 0 0 212.90 84.90H299.09C299.09 62.08 279.04 43.09 256 43.09M256 43.09" />
      </SvgIcon>
    );
  })
);

NotificationsPaused.displayName = 'NotificationsPaused';

export { NotificationsPaused };
export type { IconComponentProps } from '../types';
