/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Sync = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="SyncIcon" ref={ref} {...props}>
        <path d="M256 128V192L340.90 107.09L256 20.90V84.90A171.73 171.73 0 0 0 84.90 256C84.90 289.06 94.93 321.06 112 347.09L142.93 315.73A127.57 127.57 0 0 1 256 128M256 427.09C349.86 427.09 427.09 350.08 427.09 256C427.09 222.93 417.06 190.93 400 164.90L369.06 196.26Q384 223.14 384 256.21C384 327.25 327.04 384.21 256 384.21V320.21L171.09 404.90L256 491.09zM256 427.09" />
      </SvgIcon>
    );
  })
);

Sync.displayName = 'Sync';

export { Sync };
export type { IconComponentProps } from '../types';
