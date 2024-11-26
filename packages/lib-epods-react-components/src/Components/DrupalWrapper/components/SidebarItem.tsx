import { SideNavItem } from '../types';
import { useStyletron } from '../../../Themes';
import React, { useCallback } from 'react';
import { SIDEBAR_BASE_STYLES, NO_BORDER } from '../styles';
import { Button } from '../../Button';

export const SidebarItem = (props: { item: SideNavItem; onClickNextLevel?: () => void }) => {
  const { item, onClickNextLevel } = props;
  const [css] = useStyletron();

  const displayNextLevel = useCallback(
    (e) => {
      e.stopPropagation();
      onClickNextLevel?.();
    },
    [onClickNextLevel]
  );

  return (
    <div
      className={css({
        ...SIDEBAR_BASE_STYLES,
        justifyContent: 'space-between',
      })}
      onClick={item.onClick}
    >
      {item.children}
      {!!item?.items && (
        <Button
          iconBefore="keyboard_arrow_right"
          shape="pill"
          theme="secondary"
          aria-label="Display next menu level"
          overrides={{
            BaseButton: {
              style: () => ({
                ...NO_BORDER,
                backgroundColor: '#D9DDE3',
              }),
            },
          }}
          onClick={displayNextLevel}
        />
      )}
    </div>
  );
};
