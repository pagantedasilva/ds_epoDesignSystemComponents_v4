/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const PostAddOutline = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PostAddOutlineIcon" ref={ref} {...props}>
        <path d="M362.66 101.97H106.66V362.66H256V405.33H106.66A42.66 42.66 0 0 1 64 362.66V106.66C64 83.2 83.2 64 106.66 64H362.66A42.66 42.66 0 0 1 405.33 106.66V256H362.66zM405.33 469.33H362.66V405.33H298.66V362.66H362.66V298.88H405.33V362.66H469.33V405.33H405.33zM149.33 320H320V277.33H149.33zM149.33 256V213.33H320V256zM149.33 192H320V149.33H149.33zM149.33 192" />
      </SvgIcon>
    );
  })
);

PostAddOutline.displayName = 'PostAddOutline';

export { PostAddOutline };
export type { IconComponentProps } from '../types';
