import React from 'react';
import { RadioGroup, Radio, ALIGN } from 'baseui/radio';
import { ThemeProvider } from 'baseui';
import { IDummyProps } from './types';
import { Theme } from '../../themes/epo/index';
import { withPermissionsProps } from '../../hoc/withPermissions';

type EpoType = IDummyProps & withPermissionsProps;

const View = (props: EpoType) => {
	const { displayMode, allowed, disabled, onChange, value, name, items, overrides, ...rest } = props;
	return displayMode === 1 && allowed === false ? null : (
		<ThemeProvider theme={Theme}>
			<RadioGroup
				disabled={disabled || allowed === false}
				onChange={onChange}
				value={value}
				name={name}
				{...rest}
				overrides={{
					RadioMarkInner: {
						style: ({ $checked }) => {
							return {
								backgroundColor: 'var(--epods--color-white)',
								width: $checked ? '8px' : '0',
								height: $checked ? '8px' : '0',
							};
						},
					},
					RadioMarkOuter: {
						style: ({ $checked, $isFocused, $isHovered }) => {
							return {
								backgroundColor: $checked
									? 'var(--epods--color-primary)'
									: $isHovered
									? 'var(--epods--radiobutton-background-hover)'
									: // : $disabled
									  // ? 'rgba(28, 53, 84, 0.26)'
									  'var(--epods--radiobutton-background)',
								boxShadow: $isFocused ? '0px 0px 2px 1px var(--epods--color-primary)' : 'none',
								width: 'var(--epods--font-size-h4)',
								height: 'var(--epods--font-size-h4)',
							};
						},
					},
					Label: {
						style: () => {
							return {
								fontSize: 'var(--epods--font-size-p)',
								fontFamily: 'var(--epods--font-secondary)',
							};
						},
					},
				}}
			>
				{items &&
					// eslint-disable-next-line @typescript-eslint/no-unused-vars
					items.map((item, _index) => (
						<Radio
							key={_index}
							value={item.value}
							description={item.description}
							disabled={item.disabled || props.disabled}
							overrides={{
								Label: {
									style: () => {
										return {
											fontSize: 'var(--epods--font-size-p)',
											fontFamily: 'var(--epods--font-secondary)',
											color:
												item.disabled || props.disabled
													? 'rgba(28, 53, 84, 0.26)'
													: props.error
													? 'var(--epods--color-signal-error-text)'
													: 'inherit',
										};
									},
								},
								Description: {
									style: () => {
										return {
											fontSize: 'var(--epods--font-size-h6)',
											fontFamily: 'var(--epods--font-secondary)',
											color:
												item.disabled || props.disabled ? 'rgba(28, 53, 84, 0.26)' : 'inherit',
										};
									},
								},
								RadioMarkOuter: {
									style: ({ $checked, $isHovered, $isFocused }) => {
										return {
											boxShadow: $isFocused
												? '0 0 0px 2px var(--epods--color-signal-info)'
												: 'none',
											backgroundColor:
												item.disabled || props.disabled
													? '#dadee3'
													: $checked
													? 'var(--epods--color-primary)'
													: $isHovered
													? 'var(--epods--radiobutton-background-hover)'
													: 'var(--epods--radiobutton-background)',
										};
									},
								},
							}}
						>
							{item.label}
						</Radio>
					))}
				{props.children}
			</RadioGroup>
		</ThemeProvider>
	);
};

export default View;
