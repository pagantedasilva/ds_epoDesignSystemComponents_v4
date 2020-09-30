import React from 'react';
import { RadioGroup, Radio, ALIGN } from 'baseui/radio';
import { ThemeProvider } from 'baseui';
import { IDummyProps, IOpenInterface } from './types';
import { Theme } from '../../themes/epo/index';
import { withPermissionsProps } from '../../hoc/withPermissions';

type EpoType = IDummyProps & withPermissionsProps;

const View = (props: EpoType & IOpenInterface) => {
	const { displayMode, allowed, disabled, onChange, value, name, items, overrides, ...rest } = props;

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

	return displayMode === 1 && allowed === false ? null : (
		<ThemeProvider theme={Theme}>

			<div className={props.spacing}>
				<RadioGroup
					disabled={disabled || allowed === false}
					onChange={onChange}
					value={value}
					name={name}
					{...rest}
					overrides={{
						Input: {
							props: {
								...dataProps, 
								...dataAria,
								tabindex: props.tabindex || 0
							},
						},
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
										: 'var(--epods--radiobutton-background)',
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
						// TODO: Make radio an independent component
						// TODO: move styles to styles.tsx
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
													item.disabled || props.disabled
														? 'rgba(28, 53, 84, 0.26)'
														: 'inherit',
											};
										},
									},
									RadioMarkOuter: {
										style: ({ $checked, $isHovered, $isFocused }) => {
											return {
												boxShadow: $isFocused
													? '0 0 0px 2px var(--epods--color-focus)'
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
			</div>
		</ThemeProvider>
	);
};

export default View;
