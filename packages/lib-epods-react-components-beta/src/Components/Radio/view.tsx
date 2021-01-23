import React from 'react';
import { Radio } from 'baseui/radio';
import { BaseProvider } from 'baseui';
import { IDummyProps, IOpenInterface } from './types';
import { Theme } from '../../Themes/epo/index';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
import { overrides } from './overrides';

type EpoType = IDummyProps & withPermissionsProps & IOpenInterface;

export const View = (props: EpoType) => {
	const { displayMode, allowed } = props;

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

	return displayMode === 1 && allowed === false ? null : (
		<BaseProvider theme={Theme}>
			<Radio
				{...props}
				overrides={overrides(props, dataProps, dataAria)}
			></Radio>
		</BaseProvider>
	);
};
