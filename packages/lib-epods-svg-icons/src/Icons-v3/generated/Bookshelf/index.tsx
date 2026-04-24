/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Bookshelf = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="BookshelfIcon" ref={ref} {...props}>
        <path d="M192 448V128H256V448zM256 405.33L341.33 128L405.33 149.33L320 426.66zM106.66 405.33V128H170.66V405.33zM64 106.66V64H448V106.66zM64 106.66" />
      </SvgIcon>
    );
  })
);

Bookshelf.displayName = 'Bookshelf';

export { Bookshelf };
export type { IconComponentProps } from '../types';
