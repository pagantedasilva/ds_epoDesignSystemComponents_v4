import React from 'react';
import { IDummyProps } from './types';
import { ToolbarWrapper, toolbarChildStyle } from './styles';
import * as meta from '../../meta-data.json';
import { useStyletron } from 'styletron-react';

const ToolbarContainer = ({ className, children, size = 'default', ...rest }: IDummyProps) => {
  const [css]: any = useStyletron();
  const _size: any = {
    mini: '35px',
    compact: '45px',
    default: '55px',
    large: '65px',
  };
  return (
    <ToolbarWrapper
      data-epo={`epo-toolbar-${meta.version}`}
      className={`${className} ${css({
        backgroundColor: 'var(--epods--color-bg-heading)',
        borderBottom: '1px solid var(--epods--color-border-light)',
        height: _size[size],
        display: 'flex',
        alignItems: 'center',
      })}`}
      {...rest}
    >
      {React.Children.map(children, (child) => {
        return React.cloneElement(
          // @ts-ignore
          child,
          { size: size, style: toolbarChildStyle() }
        );
      })}
    </ToolbarWrapper>
  );
};

export const View = (props: IDummyProps) => {
  const { ...rest } = props;
  return <ToolbarContainer {...rest} />;
};
