import React from 'react';
import { IDividerHeader } from '../types';
import { dividerStyle } from '../styles';

import { useStyletron } from '../../../Themes';

const HeaderDivider = (props: IDividerHeader) => {
  const [css]: any = useStyletron();

  return <div className={css(dividerStyle(props))} data-testid="header-neutral-header-divider"></div>;
};

export default HeaderDivider;
