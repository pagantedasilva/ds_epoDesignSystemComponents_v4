import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LocationDisabled'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M694 276l-418 418c-38-50-62-114-62-182 0-166 132-298 298-298 68 0 132 24 182 62zM128 842l54 54 714-714-54-54-88 88c-56-46-124-78-200-86v-88h-84v88c-178 20-320 162-340 340h-88v84h88c8 76 40 144 86 200zM894 554h88v-84h-88c-6-48-20-96-42-136l-64 64c14 34 22 74 22 114 0 166-132 298-298 298-40 0-80-8-114-22l-64 64c42 22 88 36 136 42v88h84v-88c178-20 320-162 340-340z"
        />
      </SvgIcon>
    );
  })
);

export const LocationDisabled = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LocationDisabled'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M694 276l-418 418c-38-50-62-114-62-182 0-166 132-298 298-298 68 0 132 24 182 62zM128 842l54 54 714-714-54-54-88 88c-56-46-124-78-200-86v-88h-84v88c-178 20-320 162-340 340h-88v84h88c8 76 40 144 86 200zM894 554h88v-84h-88c-6-48-20-96-42-136l-64 64c14 34 22 74 22 114 0 166-132 298-298 298-40 0-80-8-114-22l-64 64c42 22 88 36 136 42v88h84v-88c178-20 320-162 340-340z"
        />
      </SvgIcon>
    );
  })
);
