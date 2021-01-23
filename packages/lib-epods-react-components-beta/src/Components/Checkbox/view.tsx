import React from 'react';
import { Checkbox } from 'baseui/checkbox';
import { useStyletron, BaseProvider } from 'baseui';
import { IDummyProps, IOpenInterface } from './types';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
import { CheckboxDescription } from './styles';
import { Theme } from '../../Themes/epo/themeProvider/ThemeProvider';
import { overrides } from './overrides';

type EpoType = IDummyProps & withPermissionsProps;
export const View = (props: EpoType & IOpenInterface) => {
	const [css] = useStyletron();

	const dataProps: IOpenInterface = { ...props };
	const dataAria: IOpenInterface = { ...props };

	Object.keys(dataProps).map(function(key) {
		if (!key.startsWith('data-')) {
			delete dataProps[key];
		}
	});

	Object.keys(dataAria).map(function(key) {
		if (!key.startsWith('aria-')) {
			delete dataAria[key];
		}
	});

	return (
		<BaseProvider theme={Theme}>
			<div>
			<Checkbox
				{...props}
				checkmarkType="default"
				overrides={overrides(props, dataAria, dataProps)}
			/>
			<CheckboxDescription data-epo="epo-checkbox" disabled={props.disabled ? 'disabled' : undefined}>
				{props.description}
			</CheckboxDescription>
			</div>
		</BaseProvider>
	);
};
