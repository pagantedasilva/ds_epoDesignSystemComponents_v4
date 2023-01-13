import React from 'react';
import { useStyletron } from 'styletron-react';

import { overflowWrapperStyles } from './styles';

interface Props {
  children: React.ReactNode;
}

export function OverflowWrapper({ children }: Props) {
  const [css] = useStyletron();
  return <div className={css(overflowWrapperStyles)}>{children}</div>;
}
