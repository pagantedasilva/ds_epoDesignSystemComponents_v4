import React from 'react';
import { Checkbox, STYLE_TYPE } from 'baseui/checkbox';
import { BaseProvider } from 'baseui';
import { IDummyProps } from './types';
import { overrides } from './overrides';
import { Theme } from '../../Themes/epo/themeProvider/ThemeProvider';

export const View = (props: IDummyProps) => {
	return (
		<BaseProvider theme={Theme}>
			<Checkbox {...props} checkmarkType={STYLE_TYPE.toggle_round} overrides={overrides(props)}>
				{props.children}
			</Checkbox>
		</BaseProvider>
	);
};
