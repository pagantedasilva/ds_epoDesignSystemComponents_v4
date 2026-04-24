/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const MailOutline = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="MailOutlineIcon" ref={ref} {...props}>
        <path d="M256.00 276.90L427.09 384H84.90zM427.09 128V340.90L256.00 235.09L84.90 340.90V128zM427.09 427.09C449.92 427.09 468.90 407.04 468.90 384V128C468.90 104.96 449.92 84.90 427.09 84.90H84.90A42.66 42.66 0 0 0 43.09 128V384C43.09 407.04 62.08 427.09 84.90 427.09zM427.09 427.09" />
      </SvgIcon>
    );
  })
);

MailOutline.displayName = 'MailOutline';

export { MailOutline };
export type { IconComponentProps } from '../types';
