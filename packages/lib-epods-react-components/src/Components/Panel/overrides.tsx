import React from 'react';
import { StyletronComponent } from 'styletron-react';
import meta from '../../meta-data.json';
import { styled } from '../../Themes';
import { getBaseCustomProps, getFormCustomProps } from '../../Utilities/types/SharedProps';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { MIcon } from '../Icon';
import { PanelContainerStyles, panelContentStyles, panelHeaderStyles } from './styles';
import { IDummyProps } from './types';
import { PanelOverrides as BasePanelOverrides } from 'baseui/accordion';
import { useId } from '@radix-ui/react-id';

export const PanelOverrides = (props: IDummyProps): BasePanelOverrides => {
  const HTMLAttrs = getHTMLAttributes(props);
  const headerId = useId();
  const StyledIconOverrides: StyletronComponent<any, any> = styled('div', () => {
    return {
      display: 'flex',
      marginRight: 'var(--epods--panel-header-padding-margin-icon)',
    };
  });

  const StyledMIcon: StyletronComponent<any, any> = styled(MIcon, () => {
    return {
      verticalAlign: 'bottom',
    };
  });

  const uniqueIdHeader = `panel-header-${headerId}`;
  const uniqueIdContent = `panel-content-${headerId}`;

  return {
    PanelContainer: {
      ...PanelContainerStyles(props),
      props: {
        'data-epo': `epo-panel-${meta.version}`,
        part: `epo-panel-${meta.version}`,
        $as: props.accordionList ? 'li' : 'div',
        id: props.id,
        ...HTMLAttrs.dataProps,
        className: props.className,
        ...getBaseCustomProps(props),
      },
    },

    Header: {
      ...panelHeaderStyles(props),
      props: {
        'data-epo': `epo-panel-${meta.version}`,
        'data-subcomponent': 'panel-header',
        part: `epo-panel-${meta.version}`,
        ...HTMLAttrs.ariaProps,
        ...getFormCustomProps(props),
        id: uniqueIdHeader,
        'aria-controls': uniqueIdContent,
        tabIndex: props.tabIndex || 0,
        ...props['header-props'],
      },
    },
    ToggleIcon: {
      component: ({ $expanded }) => {
        return (
          <StyledIconOverrides>
            <StyledMIcon
              color="var(--epods--panel-header-icon-color)"
              icon={$expanded ? 'keyboard_arrow_down' : 'keyboard_arrow_right'}
              aria-hidden="true"
            />
          </StyledIconOverrides>
        );
      },
    },
    Content: {
      ...panelContentStyles(props),
      props: {
        'data-epo': `epo-panel-${meta.version}`,
        part: `epo-panel-${meta.version}`,
        id: uniqueIdContent,
        'aria-labelledby': uniqueIdHeader,
        $as: 'section',
      },
    },
    ContentAnimationContainer: {
      style: {
        transitionDuration: '0ms',
      },
    },
  };
};
