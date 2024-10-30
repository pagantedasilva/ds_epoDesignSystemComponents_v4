import React from 'react';
import { StyleObject, useStyletron } from '../../Themes';

export type NavigationPanelProps = {
  theme?: 'primary' | 'secondary';
  overlay?: boolean;
  expanded?: boolean;
  handleSelection?: any; // TO DO: GIVE TYPE
} & React.ComponentPropsWithRef<'div'>;

const navigationPanelRootStyles = (theme, overlay, expanded) => {
  return {
    position: overlay ? 'absolute' : 'relative',
    backgroundColor: theme == 'secondary' ? 'var(--epods--color-corporate-cool-grey-29)' : '#333a44',
    padding: 'var(--epods--space-inset-xs)',
    height: '100%',
    width: expanded ? '400px' : '64px',
    transition: 'width 1s ease',
  } as StyleObject;
};

export const NavigationPanel = (props: NavigationPanelProps) => {
  const { handleSelection, className, theme, overlay, expanded, children, ...rest } = props;
  const [css] = useStyletron();

  return (
    <div className={css(navigationPanelRootStyles(theme, overlay, expanded))} {...rest}>
      {children}
    </div>
  );
};
