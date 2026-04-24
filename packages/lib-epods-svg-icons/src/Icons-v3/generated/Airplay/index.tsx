/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Airplay = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="AirplayIcon" ref={ref} {...props}>
        <path d="M448 458.45C471.04 458.45 491.09 438.4 491.09 415.36V159.36C491.09 136.53 471.04 117.54 448 117.54H363.09V159.36H448V415.36H64V159.36H148.90V117.54H64A42.66 42.66 0 0 0 20.90 159.36V415.36C20.90 438.4 40.96 458.45 64 458.45zM128 53.54L256 181.54L384 53.54zM128 53.54" />
      </SvgIcon>
    );
  })
);

Airplay.displayName = 'Airplay';

export { Airplay };
export type { IconComponentProps } from '../types';
