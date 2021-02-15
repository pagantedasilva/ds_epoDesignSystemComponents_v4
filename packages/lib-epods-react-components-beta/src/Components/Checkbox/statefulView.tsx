import React from 'react';
import { StatefulCheckbox } from 'baseui/checkbox';
import { BaseProvider } from 'baseui';
import { IDummyProps } from './types';
import { withPermissionsProps } from '../../Utilities/hoc';
import {
	CheckboxCheckmark,
	CheckboxCustomIcon,
	CheckboxIcon,
	CheckboxInput,
	CheckboxLabel,
	CheckboxRoot,
} from './styles';
import { overrides } from './overrides';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';

type EpoType = IDummyProps & withPermissionsProps;
export const SfView = (props: EpoType) => {
	const dataProps: any = { ...props };
	const dataAria: any = { ...props };

	Object.keys(dataProps).map(function(key, _index) {
		if (!key.startsWith('data-')) {
			delete dataProps[key];
		}
	});

	Object.keys(dataAria).map(function(key, _index) {
		if (!key.startsWith('aria-')) {
			delete dataAria[key];
		}
	});

	return (
		<BaseProvider theme={Theme}>
			<StatefulCheckbox
				{...props}
				overrides={overrides(props, dataAria, dataProps)}
			/>
		</BaseProvider>
	);
};
