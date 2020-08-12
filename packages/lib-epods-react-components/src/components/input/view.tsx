import React, { useState, useEffect } from 'react';
import { Input as InputBW } from 'baseui/input';
import { ThemeProvider } from 'baseui';
import { inputBaseStyle, inputBackStyle, inputSizes, inputError, inputPositive, inputStyle } from './styles';
import { Theme } from '../../themes/epo/index';
import { Icon } from '../icon';
import { withPermissionsProps } from '../../hoc/withPermissions';
import { IDummyProps } from './types';

type EpoType = IDummyProps & withPermissionsProps;

export const View = ({ ...props }) => {
	const { label, caption, value, onChange, onBlur, ...rest } = props;
	const [error, setError] = useState(false);
	const [myDirty, setDirty] = useState(false);
	const [myBlur, setBlurred] = useState(false);
	// const [originalValue, setValue] = useState(false);
	const [myValue, setValue] = React.useState(props.value);

	//setValue(value);

	useEffect(() => {
		if (rest.pattern) {
			const isValid = rest.pattern.test(value);
			setError(isValid);
		}
		setError((myDirty && rest.required && value === '') || props.error);
	}, [props.error, myDirty, rest.pattern, rest.required, value]);

	const onChangeHandler = (event: React.FormEvent<HTMLInputElement>) => {
		setDirty(true);
		if (rest.initValue) {
			setValue(event.currentTarget.value);
		}
		if (onChange) onChange(event);
	};

	const onBlurHandler = (event: React.FormEvent<HTMLInputElement>) => {
		setBlurred(true);
		if (onBlur) onBlur(event);
	};

	return (
		<ThemeProvider theme={Theme}>
			<div>
				{props.label && (
					<label
						style={{
							fontFamily: 'var(--epods--font-secondary)',
							color: 'var(--epods--color-brand-grey)',
							fontWeight: 400,
							fontSize: 'var(--epods--font-size-p)',
						}}
					>
						{props.label}
						{props.required && value == '' && (
							<span
								style={{
									width: '1em',
									textAlign: 'center',
									color: error
										? 'var(--epods--color-signal-error-text)'
										: 'var(--epods--color-primary)',
									display: 'inline-block',
								}}
							>
								•
							</span>
						)}
					</label>
				)}
				<InputBW
					{...props}
					onChange={onChangeHandler}
					onBlur={onBlurHandler}
					error={error || props.error}
					overrides={{
						Root: {
							style: ({ $isFocused, $error, $positive }) => {
								const focusCtrl = $isFocused
									? {
											boxShadow: '0 0 0 1px var(--epods--color-focus) inset',
											borderTopRightRadius: '4px',
											borderBottomRightRadius: '4px',
											borderTopLeftRadius: '4px',
											borderBottomLeftRadius: '4px',
											borderColor: 'var(--epods--color-focus)', //borderBottomWidth: "0px", borderLeftWidth: "0px", borderRightWidth: "0px"
									  }
									: {};
								const errorCtrl =
									$error || error
										? {
												backgroundColor: 'var(--epods--color-signal-error-background)',
												boxShadow: '0 0 0 1px var(--epods--color-signal-error) inset',
												borderTopRightRadius: '4px',
												borderBottomRightRadius: '4px',
												borderTopLeftRadius: '4px',
												borderBottomLeftRadius: '4px',
												borderTopWidth: '1px',
												borderBottomWidth: '1px',
												borderLeftWidth: '1px',
												borderRighttWidth: '1px',
												borderStyle: 'solid',
												borderTopColor: 'var(--epods--color-signal-error)',
												borderBottomColor: 'var(--epods--color-signal-error)',
												borderLeftColor: 'var(--epods--color-signal-error)',
												borderRightColor: 'var(--epods--color-signal-error)',
												':hover': {
													backgroundColor: 'rgba(221, 101, 75, 0.15)',
												},
										  }
										: {};
								const positiveCtrl = $positive
									? {
											backgroundColor: 'var(--epods--color-signal-success-background)',
											boxShadow: '0 0 0 1px var(--epods--color-signal-success) inset',
											borderTopRightRadius: '4px',
											borderBottomRightRadius: '4px',
											borderTopLeftRadius: '4px',
											borderBottomLeftRadius: '4px',
											borderColor: 'var(--epods--color-signal-success)',
									  }
									: {};
								return {
									...inputBaseStyle(props),
									...errorCtrl,
									...positiveCtrl,
									...focusCtrl,
								};
							},
						},
						InputContainer: {
							style: {
								...inputBackStyle,
								...{
									paddingTop: '0px',
									paddingBottom: '0px',
									paddingLeft: '0px',
									paddingRight: '0px',
									borderTopWidth: '0px',
									borderBottomWidth: '0px',
									borderLeftWidth: '0px',
									borderRighttWidth: '0px',
									borderTopRightRadius: '4px',
									borderBottomRightRadius: '4px',
									borderTopLeftRadius: '4px',
									borderBottomLeftRadius: '4px',
								},
								...{
									boxShadow: 'none !important',
									borderTopWidth: '0 !important',
									borderBottomWidth: '0 !important',
									borderRightWidth: '0 !important',
									borderLeftWidth: '0 !important',
								},
							},
						},
						Input: {
							style: () => {
								return {
									...inputBackStyle,
									...{
										paddingTop: '0px',
										paddingBottom: '0px',
										paddingLeft: '0px',
										paddingRight: '0px',
									},
									...inputStyle,
									...inputSizes(props),
									...{
										boxShadow: 'none !important',
										borderTopWidth: '0 !important',
										borderBottomWidth: '0 !important',
										borderRightWidth: '0 !important',
										borderLeftWidth: '0 !important',
									},
								};
							},
						},
						EndEnhancer: {
							style: {
								...inputBackStyle,
								...{
									color: 'black !important',
									paddingLeft: 'var(--epods--space-inset-s)',
									paddingRight: 'var(--epods--space-inset-s)',
								},
							},
						},
						StartEnhancer: {
							style: {
								...inputBackStyle,
								...{
									color: 'black !important',
									paddingLeft: 'var(--epods--space-inset-s)',
									paddingRight: 'var(--epods--space-inset-s)',
								},
							},
						},
					}}
					placeholder={props.placeholder}
					endEnhancer={props.iconAfter && <Icon icon={props.iconAfter} />}
					startEnhancer={props.iconBefore && <Icon icon={props.iconBefore} />}
				/>
				{props.caption && (
					<small
						style={{
							fontSize: 'var(--epods--font-size-h6)',
							marginTop: 'var(--epods--space-inset-base-s)',
						}}
					>
						{props.caption}
					</small>
				)}
				{props.errorMessage && (
					<small
						style={{
							fontSize: 'var(--epods--font-size-h6)',
							color: 'var(--epods--color-signal-error)',
							marginTop: 'var(--epods--space-inset-base-s)',
						}}
					>
						{props.errorMessage}
					</small>
				)}
			</div>
		</ThemeProvider>
	);
};
