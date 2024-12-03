import { linkStyles } from './styles';
import { IDummyProps } from './types';
import { styled } from '../../Themes';
import { StyleObject } from 'styletron-react';
import { TSize } from '../Link/types';

export const StyledElementWithCustomStyle = ({ size }: { theme: IDummyProps; size: TSize }) =>
  styled<'a', IDummyProps>('a', ({ size = 'default' }) => {
    return linkStyles({ disabled: false, size });
  });

export const StyledLinkAsButton = styled<'button', IDummyProps>('button', ({ size = 'default' }): StyleObject => {
  return linkStyles({ disabled: false, size });
});
