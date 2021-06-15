import { linkStyles } from './styles';
import { IDummyProps } from './types';
import { styled } from '../../Themes';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';
import { StyleObject } from 'styletron-react';
import React from 'react';

export function itemStyles({ $theme }: IDummyProps & { $theme: typeof Theme }): StyleObject {
	// TODO: first "false" arg should be isDisabled
	return linkStyles(false, $theme) as StyleObject;
}

export const StyledLinkAsButton = styled<IDummyProps, 'button', typeof Theme>('button', itemStyles);
