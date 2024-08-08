import { useStyletron } from '@epo/epods-react-components/lib/Themes';
import React, { ForwardedRef } from 'react';
import { level2RightStyles } from '../../sections/Menu/styles';
import { CorporateHeaderNavigationItemProps } from '../../types';

const CorporateHeaderNavigationItemLvl2Right = React.forwardRef(
  (props: CorporateHeaderNavigationItemProps, ref: ForwardedRef<HTMLDivElement>) => {
    const { children } = props;
    const [css] = useStyletron();

    return (
      <div ref={ref} className={css({ ...level2RightStyles })}>
        {children}
      </div>
    );
  }
);

export default CorporateHeaderNavigationItemLvl2Right;
