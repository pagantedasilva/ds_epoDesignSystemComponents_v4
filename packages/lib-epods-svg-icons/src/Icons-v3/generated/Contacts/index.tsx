/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Contacts = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ContactsIcon" ref={ref} {...props}>
        <path d="M363.09 148.90V180.90C363.09 217.17 292.05 235.09 256.00 235.09S148.90 216.96 148.90 180.90V148.90zM256.00 368A49.06 49.06 0 0 1 208.00 320A49.06 49.06 0 0 1 256.00 272A49.06 49.06 0 0 1 304.00 320A49.06 49.06 0 0 1 256.00 368M427.09 427.09C449.92 427.09 468.90 407.04 468.90 384V128C468.90 104.96 449.92 84.90 427.09 84.90H84.90A42.66 42.66 0 0 0 43.09 128V384C43.09 407.04 62.08 427.09 84.90 427.09zM84.90 0V43.09H427.09V0zM427.09 512V468.90H84.90V512zM427.09 512" />
      </SvgIcon>
    );
  })
);

Contacts.displayName = 'Contacts';

export { Contacts };
export type { IconComponentProps } from '../types';
