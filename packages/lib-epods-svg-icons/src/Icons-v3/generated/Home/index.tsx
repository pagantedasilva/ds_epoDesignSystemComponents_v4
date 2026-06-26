/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Home = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="HomeIcon" ref={ref} {...props}>
        <path d="M212.90 84.90H107.09V256H43.09L256 448L468.90 256H404.90V84.90H299.09V212.90H212.90zM212.90 84.90" />
      </SvgIcon>
    );
  })
);

Home.displayName = 'Home';

export { Home };
export type { IconComponentProps } from '../types';
