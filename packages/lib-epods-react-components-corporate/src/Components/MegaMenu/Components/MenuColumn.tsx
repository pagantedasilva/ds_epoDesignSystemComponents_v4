import React from 'react';
import { useStyletron } from '@epo/epods-react-components/lib/Themes';
import MegaMenuItem from './MegaMenuItem';
import { TMegaMenuItem } from '../types';
import { menuContainerStyle } from '../styles';

export function MenuColumn({
  items,
  onItemClick,
  selectedId,
  className,
}: {
  items: TMegaMenuItem[];
  onItemClick?: (item: TMegaMenuItem) => void;
  className?: string;
  selectedId?: string | number | null;
}) {
  const [css] = useStyletron();
  const defaultMenuStyling = css(menuContainerStyle);

  return (
    <div className={className}>
      <ul className={`${defaultMenuStyling}`}>
        {items.map((item) => (
          <MegaMenuItem
            key={item.id}
            id={item.id}
            label={item.label}
            link={item?.link}
            className={item?.className}
            onClick={() => onItemClick && onItemClick(item)}
            hasSubItems={!!item?.subItems?.length}
            isActive={selectedId === item.id}
          />
        ))}
      </ul>
    </div>
  );
}
