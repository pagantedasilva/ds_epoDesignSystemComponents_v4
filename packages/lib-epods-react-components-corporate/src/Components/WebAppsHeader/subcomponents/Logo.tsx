import React from 'react';
import { EpoLogo } from '../assets/EpoLogo';
import { ButtonWrap } from '../utils/ButtonWrap';

export const Logo = (props) => {
  const { onClick } = props;

  return onClick ? (
    <ButtonWrap label="logo" onClick={onClick}>
      <EpoLogo size="48px" />
    </ButtonWrap>
  ) : (
    <EpoLogo size="48px" />
  );
};
