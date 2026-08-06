import React, { useRef } from 'react';
import { useStyletron } from 'styletron-react';
import { tabHighlightStyles } from '@epo/epods-react-components/lib/Components/Tabs/styles';
import { tabsStyles } from '../styles';
import { useActiveTab } from '../hooks/useActiveTab';
import { borderRadius } from '@epo/epods-react-components/lib/Utilities/utils/Theming';

export const TabHighlight = (props: React.HTMLAttributes<HTMLDivElement>) => {
  const [css] = useStyletron();

  const ref = useRef<HTMLDivElement>(null);

  const tabHighlightStyle = tabsStyles({ type: 'tabs' }).TabHighlight.style[':after'];

  const { dimensions, highlightVisible } = useActiveTab({ ref });

  const { ':after': afterPseudoStyles, ...restStyles } = tabHighlightStyles({
    orientation: 'horizontal',
    reverse: false,
    noUnderline: false,
  });

  const afterStyles = {
    ':after': {
      ...(typeof afterPseudoStyles === 'object' && afterPseudoStyles),
      ...(typeof tabHighlightStyle === 'object' && tabHighlightStyle),
      ...borderRadius('0'),
    },
  };

  return (
    <div
      {...props}
      ref={ref}
      className={css({
        position: 'absolute',
        bottom: '0px',
        height: 'calc(var(--epods--space-inset-xxs) + 1px)',
        display: highlightVisible ? 'block' : 'none',
        width: `${dimensions.width}px`,
        transform: 'none',
        transition: 'left 200ms ease, width 200ms ease',
        ...restStyles,
        left: `${dimensions.left}px`,
        zIndex: 1,
        ...afterStyles,
      })}
    />
  );
};
