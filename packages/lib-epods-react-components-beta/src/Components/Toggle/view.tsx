import React from 'react';

import { Checkbox } from 'baseui/checkbox';

import { Provider as StyletronProvider } from 'styletron-react';
import { useStyletron, ThemeProvider } from 'baseui';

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
import { IDummyProps, IOpenInterface } from './types';
import { checkboxOverride } from './overrides';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
import { Theme } from '../../Themes/epo/themeProvider/ThemeProvider';

type EpoType = IDummyProps & withPermissionsProps;
declare const me: EpoType;

const CheckboxComponent = (props: EpoType & IOpenInterface) => {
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
		<ThemeProvider theme={Theme}>
			<Checkbox
				{...props}
				checkmarkType={props?.checkmarkType || ('toggle' as EpoType['checkmarkType'])}
				overrides={{
					Root: {
						style: toggleBaseStyle,
						props: { className: props.spacing },
					},
					Label: {
						style: toggleLabel(props),
					},
					ToggleTrack: {
						style: props.disabled ? toggleTgTrackDisabled : props.checked ? toggleTgTrack : toggleTgTrackI,
					},
					Toggle: {
						style: ({ $checked }: any) => {
							return toggle($checked);
						},
					},
					Input: {
						style: () => {
							return {
								cursor: 'pointer',
								height: '18px',
								width: '18px',
								margin: 'calc(calc(var(--epods--line-height-h2) - 18px) / 2) 0',
							};
						},
						props: {
							...dataProps,
							...dataAria,
							tabIndex: props.tabIndex || 0,
						},
					},
					ToggleInner: {
						style: toggleTgInner,
						component: ({ $checked }: any) => (
							<span style={$checked ? toggleCheck : toggleUnCheck}>{$checked ? positive : negative}</span>
						),
					},
					...checkboxOverride(props, useCss),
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
