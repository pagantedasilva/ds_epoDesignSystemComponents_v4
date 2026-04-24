/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Sitemap = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="SitemapIcon" ref={ref} {...props}>
        <path d="M192 469.33V341.33H234.66V277.33H106.66A42.66 42.66 0 0 1 64 234.66V170.66H21.33V42.66H149.33V170.66H106.66V234.66H234.66V170.66H192V42.66H320V170.66H277.33V234.66H405.33V170.66H362.66V42.66H490.66V170.66H448V234.66A42.66 42.66 0 0 1 405.33 277.33H277.33V341.33H320V469.33zM192 469.33" />
      </SvgIcon>
    );
  })
);

Sitemap.displayName = 'Sitemap';

export { Sitemap };
export type { IconComponentProps } from '../types';
