import React, { useState, useEffect } from 'react';
import { Input } from 'baseui/input';
import { BaseProvider } from 'baseui';
import { Theme } from '../../Themes/epo/index';
import { Icon } from '../Icon';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
import { IDummyProps, IOpenInterface } from './types';
import { overrides } from './overrides';

type EpoType = IDummyProps & withPermissionsProps;

export const View = (props: IOpenInterface) => {
	// TODO: strange error on using EpoType
	// TODO: move to smart component or delete
	const { label, caption, onChange, onBlur, ...rest } = props;
	const [error, setError] = useState(false);
	const [myDirty, setDirty] = useState(false);
	const [myBlur, setBlurred] = useState(false);
	const [value, setValue] = React.useState(props.value);

	useEffect(() => {
		if (rest.pattern) {
			const isValid = rest.pattern.test(value);
			setError(isValid);
		}
		setError((myDirty && rest.required && value === '') || props.error);
	}, [props.error, myDirty, rest.pattern, rest.required, value]);

	const onChangeHandler = (event: React.FormEvent<HTMLInputElement>) => {
		setDirty(true);
		if (onChange) onChange(event);
	};

	const onBlurHandler = (event: React.FormEvent<HTMLInputElement>) => {
		setBlurred(true);
		if (onBlur) onBlur(event);
	};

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
			<div style={{ display: 'flex' }}>
				<Input
					{...props}
					onChange={onChangeHandler}
					onBlur={onBlurHandler}
					error={error || props.error}
					overrides={overrides(props, dataProps, dataAria) as any}
					placeholder={props.placeholder}
					endEnhancer={
						props.iconAfter && (
							<Icon
								icon={props.iconAfter}
								for="clean"
								color={props.disabled ? 'var(--epods--color-grey-500)' : ''}
							/>
						)
					}
					startEnhancer={
						props.iconBefore && (
							<Icon
								icon={props.iconBefore}
								for="clean"
								color={props.disabled ? 'var(--epods--color-grey-500)' : ''}
							/>
						)
					}
				/>
			</div>
		</BaseProvider>
	);
};
