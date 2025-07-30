import React from 'react';
import { SvgIcon } from '../SvgIcon';

export const SidebarApplication = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SidebarApplication'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M464.512 770.816h93.227l167.381-514.816h-91.093l-35.925 117.461h-171.947l-35.84-117.461h-91.435l165.632 514.816zM574.805 449.749l-51.2 167.424c-1.48 5.034-3.429 13.188-5.144 21.429l-0.488 2.806c-1.877 9.387-3.413 17.237-4.565 23.595h-2.475c-1.152-6.357-2.688-14.336-4.565-23.936-1.877-9.387-3.84-17.493-5.973-24.277l-50.944-167.040h125.355z"
        />
      </SvgIcon>
    );
  })
);
