/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Label = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="LabelIcon" ref={ref} {...props}>
        <path d="M365.65 386.98L458.45 256.00L365.44 125.01C357.54 113.92 344.53 107.09 330.45 107.09H96.64A42.66 42.66 0 0 0 53.54 148.90V363.09C53.54 385.92 73.6 404.90 96.64 404.90H330.45C344.53 404.90 357.54 398.08 365.44 386.98M365.44 386.98" />
      </SvgIcon>
    );
  })
);

Label.displayName = 'Label';

export { Label };
export type { IconComponentProps } from '../types';
