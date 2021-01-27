import React from 'react';
import { Checkbox, STYLE_TYPE } from 'baseui/checkbox';
import { BaseProvider } from 'baseui';
import { IDummyProps } from './types';
import { overrides } from './overrides';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
import { Theme } from '../../Themes/epo/themeProvider/ThemeProvider';

type EpoType = IDummyProps & withPermissionsProps;

export const View = (props: EpoType) => {
	return (
		<BaseProvider theme={Theme}>
			<Checkbox {...props} checkmarkType={STYLE_TYPE.toggle_round} overrides={overrides(props)}>
				{props.children}
			</Checkbox>
		</BaseProvider>
	);
};
