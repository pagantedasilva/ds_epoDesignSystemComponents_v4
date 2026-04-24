/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const PhoneForwarded = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PhoneForwardedIcon" ref={ref} {...props}>
        <path d="M405.54 159.36C417.49 159.36 426.45 150.4 426.45 138.45V63.36C426.45 51.41 417.49 42.45 405.54 42.45A363.52 363.52 0 0 0 42.45 405.54C42.45 417.49 51.41 426.45 63.36 426.45H138.45C150.4 426.45 159.36 417.49 159.36 405.54Q159.36 365.22 171.52 329.38C173.65 322.34 172.37 313.38 166.4 307.41L119.46 260.48A326.40 326.40 0 0 1 260.26 119.46L307.41 166.4C313.38 172.37 322.34 173.44 329.38 171.52Q365.22 159.36 405.54 159.36M362.45 255.36V319.36H277.54V405.54H362.45V469.54L469.54 362.45zM362.45 255.36" />
      </SvgIcon>
    );
  })
);

PhoneForwarded.displayName = 'PhoneForwarded';

export { PhoneForwarded };
export type { IconComponentProps } from '../types';
