import React from 'react';
import { Checkbox } from 'baseui/checkbox';
import { BaseProvider } from 'baseui';
import { useStyletron } from 'baseui';
import { Theme } from '../../Themes/epo';
import { IDummyProps, IOpenInterface } from './types';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
import {
	CheckboxCheckmark,
	CheckboxCustomIcon,
	CheckboxDescription,
	CheckboxIcon,
	CheckboxInput,
	CheckboxLabel,
	CheckboxRoot,
} from './styles';

type EpoType = IDummyProps & withPermissionsProps;
const CheckboxComponent = (props: EpoType & IOpenInterface) => {
	// TODO: review that
	// const [css, theme] = useStyletron();
	// console.log("Custom theme not loaded :: ", theme)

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
				checkmarkType="default"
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
							? ({ $theme, $isFocused, $disabled, $checked }: any) => {
									return (
										//TODO: find a way of using:
										// - theme.checkbox.tickIconFont
										<CheckboxCustomIcon
											isFocused={$isFocused}
											disabled={$disabled}
											className={'material-icons'}
											checkmarkIconActive={props.checkmarkIconActive}
											checked={$checked}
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
							return CheckboxCheckmark(
								$theme,
								$isFocused,
								$isHovered,
								$isActive,
								$disabled,
								$checked,
								$isIndeterminate,
								props,
							);
						},
						props: {
							children: (
								//TODO: find a way of using:
								// - theme.components.checkbox.tickIconIndeterminate
								// - theme.components.checkbox.tickIconChecked
								// - theme.checkbox.tickIconFont
								<CheckboxIcon className="material-icons">
									{props.checked ? 'checked' : props.isIndeterminate ? 'remove' : null}
								</CheckboxIcon>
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
			<CheckboxDescription data-epo="epo-checkbox" disabled={props.disabled ? 'disabled' : undefined}>
				{props.description}
			</CheckboxDescription>
		</BaseProvider>
	);
};

export default CheckboxComponent;
