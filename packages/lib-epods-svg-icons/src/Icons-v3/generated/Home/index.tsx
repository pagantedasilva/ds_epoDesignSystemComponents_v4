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
        <path d="M212.90 74.45H107.09V245.54H43.09L256 437.54L468.90 245.54H404.90V74.45H299.09V202.45H212.90zM212.90 74.45" />
      </SvgIcon>
    );
  })
);

Home.displayName = 'Home';

export { Home };
export type { IconComponentProps } from '../types';
