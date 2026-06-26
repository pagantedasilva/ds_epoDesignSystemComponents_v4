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
        <path d="M404.90 107.09V340.90H107.09V107.09zM404.90 448C427.94 448 448 427.94 448 404.90V107.09C448 84.05 427.94 64 404.90 64H107.09A43.30 43.30 0 0 0 64 107.09V404.90C64 427.94 83.2 448 107.09 448H128V491.09H171.09V448H340.90V491.09H384V448zM353.06 276.05L225.92 148.90L158.08 217.17L180.90 240L225.92 195.20L330.02 299.09zM353.06 276.05" />
      </SvgIcon>
    );
  })
);

EventAvailable.displayName = 'EventAvailable';

export { EventAvailable };
export type { IconComponentProps } from '../types';
