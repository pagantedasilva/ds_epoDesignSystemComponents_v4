import React from 'react';
import { Panel } from 'baseui/accordion';
import { IDummyProps } from './types';
import {
  externalPanelPanelContainerCoverStyles,
  externalPanelPanelContainerStyles,
  externalPanelContentStyles,
} from './styles';
import * as meta from '../../meta-data.json';

export const ExternalPanelView = React.forwardRef((props: IDummyProps, ref: any) => {
  const { layout = 'default', cover, ...rest } = props;

  const layouts: { [key: string]: string } = {
    relative: 'auto',
    default: '400px',
    'fit-content': 'fit-content',
  };
  const isPresetSize = ['relative', 'fit-content', 'default'].includes(layout);
  const sizeDefinition = isPresetSize ? layouts[layout] : layout;
  console.log('REST :: ', rest);
  return (
    <Panel
      ref={ref}
      expanded={props.expanded}
      overrides={{
        PanelContainer: {
          props: {
            'data-epo': `epo-extpanel-${meta.version}`,
            part: `epo-extpanel-${meta.version}`,
            $as: 'div',
            ...rest,
          },
          style: props.cover
            ? externalPanelPanelContainerCoverStyles(sizeDefinition)
            : externalPanelPanelContainerStyles(sizeDefinition),
        },
        Header: { component: (componentProps: any) => <></> },
        Content: externalPanelContentStyles(props),
      }}
    >
      {props.children}
    </Panel>
  );
});
