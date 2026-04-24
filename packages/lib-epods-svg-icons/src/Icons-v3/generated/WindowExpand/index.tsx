/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const WindowExpand = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="WindowExpandIcon" ref={ref} {...props}>
        <path d="M353.06 469.33C374.40 469.33 391.68 451.84 391.68 430.50V353.06H430.50C452.05 353.06 469.33 335.57 469.33 314.24V81.49C469.33 60.16 451.84 42.66 430.50 42.66H158.93C137.60 42.66 120.32 60.16 120.32 81.49V158.93H81.49A38.4 38.4 0 0 0 42.66 197.76V430.50C42.66 451.84 59.73 469.33 81.49 469.33zM353.06 353.06V391.68H81.49V197.76H120.32V314.24C120.32 335.57 137.38 353.06 158.93 353.06zM158.93 81.49H430.50V275.20H158.93zM158.93 81.49" />
      </SvgIcon>
    );
  })
);

WindowExpand.displayName = 'WindowExpand';

export { WindowExpand };
export type { IconComponentProps } from '../types';
