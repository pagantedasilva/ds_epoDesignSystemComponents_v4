import React from 'react';
import { RadioGroup, Radio, ALIGN } from 'baseui/radio';
import { ThemeProvider } from 'baseui';
import { IDummyProps } from './types';
import { Theme } from '../../themes/epo/index';
import { withPermissionsProps } from '../../hoc/withPermissions';

type EpoType = IDummyProps & withPermissionsProps;

const View = (props: EpoType) => {
	return props.displayMode === 1 && props.allowed === false ? null : (
		<ThemeProvider theme={Theme}>
			<RadioGroup
				disabled={props.disabled || props.allowed === false}
				onChange={props.onChange}
				value={props.value}
				overrides={{
					RadioMarkOuter: {
						style: () => {
							return {
								backgroundColor: 'var(--epods--color-primary)',
							};
						},
					},
				}}
			>
				{props.items.map(item => (
					<Radio key={Date.now() + '--' + item.value} value={item.value}>
						{item.label}
					</Radio>
				))}
			</RadioGroup>
		</ThemeProvider>
	);
};

export default View;
