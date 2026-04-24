/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Link = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="LinkIcon" ref={ref} {...props}>
        <path d="M363.09 363.09A106.66 106.66 0 0 0 468.90 256C468.90 196.90 421.97 148.90 363.09 148.90H276.90V190.08H363.09C398.93 190.08 429.01 219.94 429.01 256S398.93 322.13 362.66 322.13H276.69V362.88zM171.09 235.09V276.90H340.90V235.09zM82.98 256C82.98 219.94 112.85 189.86 149.12 189.86H235.09V148.90H148.90A106.66 106.66 0 0 0 43.09 256C43.09 315.09 90.02 363.09 148.90 363.09H235.09V321.92H148.90A66.13 66.13 0 0 1 83.2 256M83.2 256" />
      </SvgIcon>
    );
  })
);

Link.displayName = 'Link';

export { Link };
export type { IconComponentProps } from '../types';
