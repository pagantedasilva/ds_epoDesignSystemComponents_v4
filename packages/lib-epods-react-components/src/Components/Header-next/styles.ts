import { StyletronComponent } from 'styletron-react';
import { styled, useStyletron } from '../../Themes';
import React from 'react';

export const headerRootStyles = (props: any) => {
  return {
    display: 'flex',
    justifyContent: 'space-between',
    borderBottomWidth: '2px',
    borderBottomStyle: 'solid',
    borderBottomColor: 'var(--epods--color-border)',
    height:
      props.size == 'compact'
        ? 'var(--epods--header-container-compact-height)'
        : 'var(--epods--header-container-default-height)',
    alignItems: 'center',
    position: 'relative',
    backgroundColor: props.backgroundColor,
    color: 'var(--epods--color-text-primary)',
    zIndex: props.zIndex || 1051, //  it should be more than --epods--zindex-off-canvas: 1050;
  };
};
