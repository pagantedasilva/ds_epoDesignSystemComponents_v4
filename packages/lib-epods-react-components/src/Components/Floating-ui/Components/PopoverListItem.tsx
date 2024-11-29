import React from 'react';
import { useStyletron } from 'styletron-react';
import { MIcon } from '../../Icon';
import {
  popoverListItemStyles,
  popoverListItemContentStyles,
  popoverListItemLabelStyles,
  popoverSeparatorStyles,
} from '../styles';

export const PopoverListItem = (props: any) => {
  const [css] = useStyletron();
  const { label, icon, disabled, isNested, size = 'default' } = props;

  return (
    <div className={css(popoverListItemStyles(disabled))}>
      <div className={css(popoverListItemContentStyles)}>
        {icon && <MIcon icon={icon} />}
        <div className={css(popoverListItemLabelStyles(size))}>{label}</div>
      </div>
      {isNested && <MIcon icon={'keyboard_arrow_right'} />}
    </div>
  );
};

export const PopoverSeparator = () => {
  const [css] = useStyletron();
  return <hr className={css(popoverSeparatorStyles)} />;
};
