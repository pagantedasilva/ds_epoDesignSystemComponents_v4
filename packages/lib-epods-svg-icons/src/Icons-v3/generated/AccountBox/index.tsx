/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const AccountBox = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="AccountBoxIcon" ref={ref} {...props}>
        <path d="M128 148.90V128H384V148.90C384 192 299.09 215.04 256 215.04S128 192 128 148.90M320 320C320 354.98 290.98 384 256 384S192 354.98 192 320S221.01 256 256 256S320 285.01 320 320M64 404.90C64 427.94 83.2 448 107.09 448H404.90C427.94 448 448 427.94 448 404.90V107.09C448 84.05 427.94 64 404.90 64H107.09A43.30 43.30 0 0 0 64 107.09zM64 404.90" />
      </SvgIcon>
    );
  })
);

AccountBox.displayName = 'AccountBox';

export { AccountBox };
export type { IconComponentProps } from '../types';
