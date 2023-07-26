import React from 'react';

import './GridContainer.module.scss';

export interface Props {
  children: React.ReactNode;
  columns: number;
}

export function GridContainer({children, columns}: Props) {
  return (
    <ul
      className={'GridContainer'}
      style={
        {
          '--col-count': columns,
        } as React.CSSProperties
      }
    >
      {children}
    </ul>
  );
}