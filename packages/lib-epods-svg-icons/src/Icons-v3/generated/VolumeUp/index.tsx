/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const VolumeUp = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="VolumeUpIcon" ref={ref} {...props}>
        <path d="M299.09 443.09C385.06 423.89 447.99 347.09 447.99 256A190.93 190.93 0 0 0 299.09 68.90V113.06A147.2 147.2 0 0 1 404.90 256A147.2 147.2 0 0 1 299.09 398.93zM351.99 256C351.99 218.02 331.09 186.02 299.09 170.02V341.97A96 96 0 0 0 351.99 256M63.99 320H148.90L255.99 427.09V84.90L148.90 192H63.99zM63.99 320" />
      </SvgIcon>
    );
  })
);

VolumeUp.displayName = 'VolumeUp';

export { VolumeUp };
export type { IconComponentProps } from '../types';
