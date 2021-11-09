import React from 'react';
import { Avatar } from 'baseui/avatar';
import { IDummyProps } from './types';
import { overrides as customOverrides } from './overrides';
import { mergeOverrides, useStyletron } from 'baseui';
import { Overrides } from 'baseui/overrides';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';

export const View = (props: IDummyProps, ref: any) => {
	const [css, theme] = useStyletron();
	const tt: typeof Theme = theme;
	const { overrides, size = tt.avatar.size, ...rest } = props;

	const getFirstAndLastName = (name: String) => {
		var text_arr = name.split(' ');
		return text_arr[0] + ' ' + text_arr[text_arr.length - 1];
	};

	return (
		<Avatar
			{...rest}
			size={size}
			ref={ref}
			overrides={
				overrides ? mergeOverrides(customOverrides(props), overrides as Overrides<any>) : customOverrides(props)
			}
			name={getFirstAndLastName(props.name)}
		/>
	);
};
