/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const NewReleases = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="NewReleasesIcon" ref={ref} {...props}>
        <path d="M276.90 235.09V363.09H235.09V235.09zM276.90 148.90V192H235.09V148.90zM491.09 256L439.04 196.90L446.08 117.97L369.06 100.90L328.95 33.06L256 64L183.04 33.06L142.93 100.05L66.13 117.97L72.96 196.90L20.90 256L72.96 315.94L65.92 394.02L142.93 411.09L183.04 478.93L256 448L328.96 478.93L369.06 411.09L445.86 394.02L439.04 315.09zM491.09 256" />
      </SvgIcon>
    );
  })
);

NewReleases.displayName = 'NewReleases';

export { NewReleases };
export type { IconComponentProps } from '../types';
