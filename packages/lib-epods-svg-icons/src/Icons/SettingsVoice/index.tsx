import React from 'react';
import { SvgIcon } from '../SvgIcon';

export const SettingsVoice = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SettingsVoice'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M809.795 597.937c0-145.901-115.92-267.816-255.824-287.802v-139.904h-83.942v139.904c-139.904 19.986-255.824 141.902-255.824 287.802h71.951c0-127.916 107.925-217.85 225.845-217.85s225.845 89.939 225.845 217.85h71.951zM639.916 0.352v85.937h85.937v-85.937h-85.937zM470.029 0.352v85.937h83.942v-85.937h-83.942zM512 470.029c-69.952 0-127.916 57.96-127.916 127.916v255.824c0 69.952 57.96 127.916 127.916 127.916s127.916-57.96 127.916-127.916v-255.824c0-69.952-57.96-127.916-127.916-127.916zM298.147 0.352v85.937h85.937v-85.937h-85.937z" />
      </SvgIcon>
    );
  })
);
