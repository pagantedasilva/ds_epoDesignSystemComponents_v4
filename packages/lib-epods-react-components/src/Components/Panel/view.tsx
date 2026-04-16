import React from 'react';
import { Panel, StatefulPanel, StatefulPanelProps } from 'baseui/accordion';
import { IDummyProps } from './types';
import { contentStyles, verticalDividerStyles, verticalDividerWrapperStyles } from './styles';
import { styled, useStyletron } from '../../Themes';
import { PanelOverrides } from './overrides';
import { mergeOverrides } from 'baseui';

const WithVerticalDivider = ({ children }) => {
  const [css] = useStyletron();
  return (
    <div className="d-flex h-100">
      <div className={`d-flex justify-content-center ${css(verticalDividerWrapperStyles)}`}>
        <div className={`h-100 ${css(verticalDividerStyles)}`} />
      </div>
      <div className="flex-fill">{children}</div>
    </div>
  );
};

export const StatefulViewPanel = (props: IDummyProps & StatefulPanelProps) => {
  const [css] = useStyletron();
  const { overrides, title, headerEllipsis, ...rest } = props;

  return (
    <StatefulPanel
      {...rest}
      title={headerEllipsis ? <HeaderContentWrapper>{title}</HeaderContentWrapper> : title}
      overrides={overrides ? mergeOverrides(PanelOverrides(props), overrides) : PanelOverrides(props)}
    >
      <div className={css(contentStyles(props))}>
        {props.theme === 'phantom' && props.hasTreeViewLine ? (
          <WithVerticalDivider>{props.children}</WithVerticalDivider>
        ) : (
          props.children
        )}
      </div>
    </StatefulPanel>
  );
};

export const ViewPanel = React.forwardRef((props: IDummyProps, ref: any) => {
  const [css] = useStyletron();
  const { rootref, overrides, title, headerEllipsis, ...rest } = props;

  return (
    <Panel
      ref={ref}
      {...rest}
      title={headerEllipsis ? <HeaderContentWrapper>{title}</HeaderContentWrapper> : title}
      overrides={overrides ? mergeOverrides(PanelOverrides(props), overrides as any) : PanelOverrides(props)}
    >
      <div className={css(contentStyles(props))}>
        {props.theme === 'phantom' && props.hasTreeViewLine ? (
          <WithVerticalDivider>{props.children}</WithVerticalDivider>
        ) : (
          props.children
        )}
      </div>
    </Panel>
  );
});
const HeaderContentWrapper = styled('div', () => {
  return {
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  };
});

export const PanelFooter = styled('div', () => {
  return {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 'var(--epods--space-inset-m)',
    width: '100%',
  };
});
