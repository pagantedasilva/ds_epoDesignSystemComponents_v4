import { useStyletron } from 'baseui';
import React from 'react';
import { SidebarGroupProps } from '.';
import { STYLES } from './styles';
import { cloneWithProp } from './utils';

export const SidebarGroup: React.FC<SidebarGroupProps> = ({ children, size, ...rest }) => {
  const [css] = useStyletron();

  if (React.Children.count(children) === 0) {
    return null;
  }

  return (
    <nav className={css(STYLES.GROUP)} {...rest}>
      <ul className={css(STYLES.GROUP_LIST)}>
        {React.Children.map(children, (child, i) => {
          const {
            props: { id, icon, children },
          } = child;

          const key = `${id}-${i}-${typeof icon === 'string' && icon}-${typeof children === 'string' && children}`;

          if (!child) {
            return null;
          }
          return <li key={key}>{cloneWithProp(child, { size })}</li>;
        })}
      </ul>
    </nav>
  );
};
