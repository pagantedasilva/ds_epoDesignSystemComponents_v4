import React from 'react';
import { useStyletron } from '../../../Themes';
import { ButtonWrap } from '../utils/ButtonWrap';

export const Title = (props) => {
  const [css] = useStyletron();
  const { onClick, title } = props;

  return onClick ? (
    <ButtonWrap onClick={onClick}>
      <div
        className={css({
          fontSize: '15px',
          lineHeight: '130%',
          textTransform: 'uppercase',
          color: 'var(--epods--color-corporate-cool-grey-15)',
        })}
      >
        {title}
      </div>
    </ButtonWrap>
  ) : (
    <div
      className={css({
        fontSize: '15px',
        lineHeight: '130%',
        textTransform: 'uppercase',
        color: 'var(--epods--color-corporate-cool-grey-15)',
      })}
    >
      {title}
    </div>
  );
};
