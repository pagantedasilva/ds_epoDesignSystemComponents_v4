import React from 'react';
import { Checkbox } from 'baseui/checkbox';
import { useStyletron, BaseProvider } from 'baseui';
import { IDummyProps, IOpenInterface } from './types';
import { overrides } from './overrides';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
import { Theme } from '../../Themes/epo/themeProvider/ThemeProvider';

type EpoType = IDummyProps & withPermissionsProps & IOpenInterface;
// declare const me: EpoType; //TODO: is this for exporting?

const CheckboxComponent = (props: EpoType) => {
	const positive = props.literalType === 'onoff' || props['literalType'] === 'onoff' ? 'On' : 'Yes';
	const negative = props.literalType === 'onoff' || props['literalType'] === 'onoff' ? 'Off' : 'No';
	const [useCss] = useStyletron();

	const dataProps: IOpenInterface = { ...props };
	const dataAria: IOpenInterface = { ...props };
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
			<Checkbox
				{...props}
				checkmarkType={props?.checkmarkType || ('toggle' as EpoType['checkmarkType'])}
				overrides={overrides(props, dataProps, dataAria, positive, negative, useCss)}
			/>
		</BaseProvider>
	);
};

export const View = (props: EpoType) => {
	return (<CheckboxComponent {...props} />);
};
