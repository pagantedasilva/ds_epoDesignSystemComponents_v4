import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SettingsEthernet'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M758 790l232-278-232-278-66 54 186 224-186 224zM470 470v84h84v-84h-84zM726 554v-84h-86v84h86zM298 470v84h86v-84h-86zM332 736l-186-224 186-224-66-54-232 278 232 278z"
        />
      </SvgIcon>
    );
  })
);

export const SettingsEthernet = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SettingsEthernet'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M758 790l232-278-232-278-66 54 186 224-186 224zM470 470v84h84v-84h-84zM726 554v-84h-86v84h86zM298 470v84h86v-84h-86zM332 736l-186-224 186-224-66-54-232 278 232 278z"
        />
      </SvgIcon>
    );
  })
);
