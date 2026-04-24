/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const FolderInformation = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="FolderInformationIcon" ref={ref} {...props}>
        <path d="M448.23 306.64V372.77A42.66 42.66 0 0 1 405.57 415.44H234.90L192.23 458.11H64.23A42.66 42.66 0 0 1 21.57 415.44V159.44C21.57 135.97 40.77 116.77 64.23 116.77H219.97A148.90 148.90 0 1 1 448.23 306.64M341.57 95.44C281.83 95.44 234.90 142.37 234.90 202.11S281.83 308.77 341.57 308.77S448.23 261.84 448.23 202.11S401.30 95.44 341.57 95.44M362.90 116.77H320.23V223.44H362.90zM362.90 244.77H320.23V287.44H362.90zM362.90 244.77" />
      </SvgIcon>
    );
  })
);

FolderInformation.displayName = 'FolderInformation';

export { FolderInformation };
export type { IconComponentProps } from '../types';
