import React from 'react';
import { StyletronComponent } from 'styletron-react';
import meta from '../../meta-data.json';
import { ComponentWrapper } from '../../Utilities/components';
import { styled, useStyletron } from '../../Themes';
import { getBaseCustomProps, getFormCustomProps } from '../../Utilities/types/SharedProps';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { MIcon } from '../Icon';
import { PanelContainerStyles, panelContentStyles, panelHeaderStyles } from './styles';
import { IDummyProps } from './types';
import { PanelOverrides as BasePanelOverrides } from 'baseui/accordion';
import { useId } from '@radix-ui/react-id';

/**
 * Custom Header used when `headerActions` is provided.
 *
 * BaseWeb renders the whole accordion header as a single `role="button"` element
 * (the expand/collapse toggle). Putting interactive controls in `title` would nest
 * them inside that button, which is invalid markup and an accessibility problem.
 *
 * This component keeps the toggle button as the only interactive header element and
 * renders the actions as a SIBLING of it, inside a non-interactive header row.
 */
const HeaderWithActions = React.forwardRef<HTMLDivElement, any>(function HeaderWithActions(compProps, ref) {
  const [css] = useStyletron();
  const { children, $barStyleFn, $headerActions, $disabled, $expanded, $isFocusVisible, $style, ...toggleProps } =
    compProps;

  const resolvedBarStyle =
    typeof $barStyleFn === 'function' ? $barStyleFn({ $disabled, $expanded, $isFocusVisible }) : $barStyleFn || {};

  // The flex layout that arranges title + chevron belongs on the toggle button.
  // The wrapper row only needs to lay out [toggle button | actions].
  const { justifyContent, flexFlow, ...barStyle } = resolvedBarStyle;

  return (
    <div className={css({ ...barStyle, display: 'flex', alignItems: 'stretch', width: '100%' })}>
      <div
        ref={ref}
        {...toggleProps}
        className={css({
          display: 'flex',
          alignItems: 'center',
          flex: '1 1 auto',
          minWidth: 0,
          flexFlow,
          justifyContent,
          // Header uses the dedicated SemiBold font family (matches BaseWeb font350),
          // not a numeric weight, so the "Source Sans Pro SemiBold" face is rendered.
          fontFamily: 'var(--epods--font-base-semibold)',
          cursor: $disabled ? 'not-allowed' : 'pointer',
          backgroundColor: 'transparent',
          ':focus': {
            outline: '2.01px solid var(--epods--color-border-focus) !important',
            outlineOffset: '0 !important',
          },
        })}
      >
        {children}
      </div>
      <ComponentWrapper
        $as="div"
        className="d-flex align-items-center flex-auto ml-s"
        // Stop activation from bubbling to the toggle button so action clicks /
        // Enter / Space do not expand or collapse the panel.
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.stopPropagation()}
      >
        {$headerActions}
      </ComponentWrapper>
    </div>
  );
});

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

  const headerStyles = panelHeaderStyles(props);

  const headerCommonProps = {
    'data-epo': `epo-panel-${meta.version}`,
    'data-subcomponent': 'panel-header',
    part: `epo-panel-${meta.version}`,
    ...HTMLAttrs.ariaProps,
    ...getFormCustomProps(props),
    id: uniqueIdHeader,
    'aria-controls': uniqueIdContent,
    tabIndex: props.tabIndex || 0,
    ...props['header-props'],
  };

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

    Header: props.headerActions
      ? {
          component: HeaderWithActions,
          props: {
            ...headerCommonProps,
            $barStyleFn: headerStyles.style,
            $headerActions: props.headerActions,
          },
        }
      : {
          ...headerStyles,
          props: headerCommonProps,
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
