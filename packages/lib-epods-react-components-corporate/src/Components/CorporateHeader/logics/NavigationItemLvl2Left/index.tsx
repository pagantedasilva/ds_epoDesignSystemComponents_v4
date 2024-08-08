import { useStyletron } from '@epo/epods-react-components/lib/Themes';
import React, { ForwardedRef } from 'react';
import { level2LeftStyles } from '../../sections/Menu/styles';
import { CorporateHeaderNavigationItemProps } from '../../types';

const CorporateHeaderNavigationItemLvl2Left = React.forwardRef(
  (props: CorporateHeaderNavigationItemProps, ref: ForwardedRef<HTMLDivElement>) => {
    const { children } = props;
    const [css] = useStyletron();

    return (
      <div ref={ref} className={css({ ...level2LeftStyles })}>
        {children}
      </div>
    );
  }
);

export default CorporateHeaderNavigationItemLvl2Left;
