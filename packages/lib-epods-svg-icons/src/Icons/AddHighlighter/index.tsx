import React from 'react';
import { SvgIcon } from '../SvgIcon';

export const AddHighlighter = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AddHighlighter'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M401.694 721.151h-70.714v-418.303h70.714v179.44h221.132v-179.44h70.201v418.303h-70.201v-168.216h-221.132v168.216zM938.997 512c0 235.824-191.175 426.998-426.998 426.998-235.824 0-426.998-191.174-426.998-426.998 0-235.827 191.174-426.997 426.998-426.997s426.998 191.169 426.998 426.997zM865.041 512c0-194.981-158.060-353.041-353.043-353.041-194.98 0-353.043 158.060-353.043 353.041s158.063 353.043 353.043 353.043c194.983 0 353.043-158.063 353.043-353.043z" />
      </SvgIcon>
    );
  })
);
