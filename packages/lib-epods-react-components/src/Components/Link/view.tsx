import { styled } from '../../Themes';
import { StyleObject } from 'styletron-react';
import { anchorStyles, buttonStyles, customLinkStyles } from './styles';
import { LINK_AS, LINK_SIZE, IDummyProps } from './types';

export const StyledLinkAsButton = styled<'button', IDummyProps & { $isUnderlined?: boolean }>(
  LINK_AS.BUTTON,
  ({ size = LINK_SIZE.DEFAULT, $isUnderlined, disabled }): StyleObject => {
    return buttonStyles({ disabled, size, $isUnderlined });
  }
);

export const StyledLinkAsAnchor = styled<'a', IDummyProps & { $isUnderlined?: boolean }>(
  LINK_AS.ANCHOR,
  ({ size = LINK_SIZE.DEFAULT, $isUnderlined }): StyleObject => {
    return anchorStyles({ size, $isUnderlined });
  }
);

export const StyledElementWithCustomStyle = styled<'a', IDummyProps>(
  'a',
  ({ size = LINK_SIZE.DEFAULT }): StyleObject => {
    return customLinkStyles({ size, disabled: false });
  }
);
