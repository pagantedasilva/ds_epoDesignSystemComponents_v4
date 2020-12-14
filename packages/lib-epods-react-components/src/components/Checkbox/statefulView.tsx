import React from 'react';
import { StatefulCheckbox } from 'baseui/checkbox';
import { BaseProvider } from 'baseui';
import { Theme } from '../../Themes/epo';
import { IDummyProps, IOpenInterface } from './types';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
import {
	CheckboxCheckmark,
	CheckboxCustomIcon,
	CheckboxIcon,
	CheckboxInput,
	CheckboxLabel,
	CheckboxRoot,
} from './styles';

type EpoType = IDummyProps & withPermissionsProps;
const CheckboxComponent = (props: IOpenInterface) => {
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
			<StatefulCheckbox
				{...props}
				overrides={{
					Root: {
						style: ({ $theme }) => {
							return CheckboxRoot($theme);
						},
						props: {
							className: props.className || props.spacing,
							'data-epo': 'epo-checkbox',
							key: props.key,
							ref: props.ref,
						},
					},
					Label: {
						style: ({ $theme, $disabled, $error }) => {
							return CheckboxLabel($theme, $disabled, $error, props);
						},
					},
					Checkmark: {
						component: props.checkmarkIcon
							? ({ $theme, $isFocused, $isHovered, $isActive, $disabled, $checked }: any) => {
									return (
										<CheckboxCustomIcon
											isFocused={$isFocused}
											disabled={$disabled}
											className="material-icons"
											color={$checked ? props.checkmarkIconActive || 'black' : 'gray'}
										>
											{props.checkmarkIcon}
										</CheckboxCustomIcon>
									);
							  }
							: undefined,
						style: ({
							$theme,
							$isFocused,
							$isHovered,
							$isActive,
							$disabled,
							$checked,
							$isIndeterminate,
						}) => {
							return {
								...CheckboxCheckmark(
									$theme,
									$isFocused,
									$isHovered,
									$isActive,
									$disabled,
									$checked,
									$isIndeterminate,
									props,
								),
							};
						},
						props: {
							children: (
								<CheckboxIcon className="material-icons">{props.checked ? 'check' : null}</CheckboxIcon>
							),
						},
					},
					Input: {
						style: ({ $theme }) => {
							return CheckboxInput($theme);
						},
						props: {
							...dataProps,
							...dataAria,
							tabIndex: props.tabIndex || 0,
							role: props.role,
						},
					},
				}}
			/>
		</BaseProvider>
	);
};

export default CheckboxComponent;
