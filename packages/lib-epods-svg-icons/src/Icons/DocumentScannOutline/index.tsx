import React from 'react';
import { SvgIcon } from '../SvgIcon';

export const DocumentScannOutline = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DocumentScannOutline'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M318.061 861.091h-116.364v-116.364h-77.575v193.939h193.939v-77.575zM899.879 744.729v193.939h-193.939v-77.575h116.364v-116.364h77.575zM318.061 162.909h-116.364v116.364h-77.575v-193.939h193.939v77.575zM822.304 279.271v-116.364h-116.364v-77.575h193.939v193.939h-77.575zM705.939 744.729h-387.879v-465.454h387.879v465.454zM783.515 279.271c0-42.668-34.91-77.575-77.575-77.575h-387.879c-42.668 0-77.575 34.91-77.575 77.575v465.454c0 42.668 34.91 77.575 77.575 77.575h387.879c42.668 0 77.575-34.91 77.575-77.575v-465.454zM628.364 667.15h-232.729v-77.575h232.729v77.575zM628.364 550.79h-232.729v-77.575h232.729v77.575zM628.364 434.425h-232.729v-77.575h232.729v77.575z" />
      </SvgIcon>
    );
  })
);
