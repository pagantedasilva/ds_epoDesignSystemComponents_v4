/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const EventAvailable = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="EventAvailableIcon" ref={ref} {...props}>
        <path d="M404.90 85.54V319.36H107.09V85.54zM404.90 426.45C427.94 426.45 448 406.4 448 383.36V85.54C448 62.50 427.94 42.45 404.90 42.45H107.09A43.30 43.30 0 0 0 64 85.54V383.36C64 406.4 83.2 426.45 107.09 426.45H128V469.54H171.09V426.45H340.90V469.54H384V426.45zM353.06 254.50L225.92 127.36L158.08 195.62L180.90 218.45L225.92 173.65L330.02 277.54zM353.06 254.50" />
      </SvgIcon>
    );
  })
);

EventAvailable.displayName = 'EventAvailable';

export { EventAvailable };
export type { IconComponentProps } from '../types';
