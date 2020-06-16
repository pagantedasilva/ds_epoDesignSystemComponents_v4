import React from 'react';

import { Checkbox } from 'baseui/checkbox';

import { ThemeProvider } from 'baseui';
import { Provider as StyletronProvider } from 'styletron-react';
import { Theme } from '../../themes/epo';

import {
	toggleBaseStyle,
	toggle,
	toggleTgTrack,
	toggleTgTrackI,
	toggleTgInner,
	toggleLabel,
	toggleCheck,
	toggleUnCheck,
	toggleTgTrackDisabled,
} from './styles';
import { IDummyProps } from './types';
import { withPermissionsProps } from 'hoc';
import { Icon } from 'components/icon';

type EpoType = IDummyProps & withPermissionsProps;

const CheckboxComponent = (props: EpoType) => {
	const positive =
		props.literalType === 'onoff' || props['literalType'] === 'onoff'
			? 'On'
			: props.literalType === 'yesno' || props['literalType'] === 'yesno'
			? 'Yes'
			: '';
	const negative =
		props.literalType === 'onoff' || props['literalType'] === 'onoff'
			? 'Off'
			: props.literalType === 'yesno' || props['literalType'] === 'yesno'
			? 'No'
			: '';
	if (positive === '') {
		console.warn('The value for literalType is not valid, the value must be "onoff" or "yesno"');
	}

	const checkboxOverride = (_props: any) => {
		if (_props.checkmarkIcon) {
			return {
				Checkmark: () => (
					<span style={{ padding: '4px 8px' }}>
						<Icon
							color={_props.checked ? _props.checkmarkIconActive || 'black' : 'gray'}
							icon={_props.checkmarkIcon}
						/>
					</span>
				),
			};
		}
		return {};
	};

	return (
		<ThemeProvider theme={Theme}>
			<Checkbox
				{...props}
				checkmarkType={props?.checkmarkType || ('toggle' as EpoType['checkmarkType'])}
				overrides={{
					Root: {
						style: toggleBaseStyle,
					},
					Label: {
						style: toggleLabel,
					},
					ToggleTrack: {
						style: props.disabled ? toggleTgTrackDisabled : props.checked ? toggleTgTrack : toggleTgTrackI,
					},
					Toggle: {
						style: ({ $checked }: any) => {
							return toggle($checked);
						},
					},
					ToggleInner: {
						style: toggleTgInner,
						component: ({ $checked }: any) => (
							<span style={$checked ? toggleCheck : toggleUnCheck}>{$checked ? positive : negative}</span>
						),
					},
					...checkboxOverride(props),
				}}
			/>
		</ThemeProvider>
	);
};

const View = (props: EpoType) => {
	return (
		<>
			{props.engine ? (
				<StyletronProvider value={props.engine}>
					<CheckboxComponent {...props} />
				</StyletronProvider>
			) : (
				<CheckboxComponent {...props} />
			)}
		</>
	);
};

export default View;
