import React from 'react';

import meta from '../../../meta-data.json';

import { useStyletron } from '../../../Themes';
import { headerRootStyles } from '../styles';
import { IDummyProps } from '../types';

const HeaderContainer = React.forwardRef((props: IDummyProps, ref: any) => {
  const { className, children, zIndex, size = 'default' } = props;
  const [css]: any = useStyletron();

  let cssClass = css(headerRootStyles({ zIndex, size }));
  if (className) {
    cssClass = css(headerRootStyles({ zIndex, size })) + ' ' + className;
  }

  return (
    <header
      data-epo={`epo-header-neutral-${meta.version}`}
      className={cssClass}
      data-testid="header-container"
      ref={ref}
    >
      {children}
    </header>
  );
});

export default HeaderContainer;
