/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const CreateNewFolder = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="CreateNewFolderIcon" ref={ref} {...props}>
        <path d="M404.90 212.90V256H340.90V320H299.09V256H235.09V212.90H299.09V148.90H340.90V212.90zM427.09 384C450.98 384 468.90 364.8 468.90 340.90V128C468.90 103.89 450.98 84.90 427.09 84.90H84.90C61.01 84.90 43.09 104.10 43.09 128V384C43.09 407.89 61.01 427.09 84.90 427.09H212.90L256 384zM427.09 384" />
      </SvgIcon>
    );
  })
);

CreateNewFolder.displayName = 'CreateNewFolder';

export { CreateNewFolder };
export type { IconComponentProps } from '../types';
