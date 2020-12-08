import React from 'react';
import { Checkbox } from 'baseui/checkbox';
import { BaseProvider } from 'baseui';
import {useStyletron} from 'baseui';
import { Theme } from '../themes/epo';
import { IDummyProps, IOpenInterface } from './types';
import { withPermissionsProps } from '../hoc';
import { CheckboxCheckmark, CheckboxCustomIcon, CheckboxIcon, CheckboxInput, CheckboxLabel, CheckboxRoot } from './styles';

type EpoType = IDummyProps & withPermissionsProps;
const CheckboxComponent = (props: EpoType & IOpenInterface) => {
	const [css, theme] = useStyletron();
	console.log("Custom theme not loaded :: ", theme)

	const dataProps: IOpenInterface = { ...props };
	const dataAria: IOpenInterface = { ...props };

	Object.keys(dataProps).map(function (key, _index) {
		if (!key.startsWith('data-')) {
			delete dataProps[key];
		}
	});

	Object.keys(dataAria).map(function (key, _index) {
		if (!key.startsWith('aria-')) {
			delete dataAria[key];
		}
	});

	return (
		<BaseProvider theme={Theme}>
			<Checkbox
				{...props}
				checkmarkType="default"
				overrides={{
					Root: {
						style: ({$theme}) => {
							return CheckboxRoot($theme)
						},
						props: {
							className: props.className || props.spacing,
							"data-epo": "epo-checkbox",
							key: props.key,
							ref: props.ref
						},
					},
					Label: {
						style: ({ $theme, $disabled, $error }) => {
							return CheckboxLabel($theme, $disabled, $error, props)
						},
					},
					Checkmark: {
						component: props.checkmarkIcon
							? ({ $theme, $isFocused, $isHovered, $isActive, $disabled, $checked }) => {
								//TODO: find a way of using: theme.components.checkbox.tickIconIndeterminate
								return (
									<CheckboxCustomIcon 
										isFocused={$isFocused} 
										disabled={$disabled} 
										className="material-icons" 
										// color={$checked ? props.checkmarkIconActive || 'black' : 'grey'}
										checkmarkIconActive={props.checkmarkIconActive}
										checked={$checked}>
										{props.checkmarkIcon}
									</CheckboxCustomIcon>)
							}
							: undefined,
						style: ({ $theme, $isFocused, $isHovered, $isActive, $disabled, $checked, $isIndeterminate }) => {
							return CheckboxCheckmark($theme, $isFocused, $isHovered, $isActive, $disabled, $checked, $isIndeterminate, props)
						},
						props: {
							children: (
								//TODO: find a way of using: theme.components.checkbox.tickIconIndeterminate
								<CheckboxIcon className="material-icons">
									{props.isIndeterminate 
										? 'remove'
										: props.checked 
											? 'check' 
											: null}
								</CheckboxIcon>)
						}
					},
					Input: {
						style: ({$theme}) => {
							return CheckboxInput($theme)
						},
						props: {
							...dataProps,
							...dataAria,
							tabIndex: props.tabIndex || 0,
							role: props.role
						},
					},
				}}
			/>
		</BaseProvider>
	);
};

export default CheckboxComponent;
