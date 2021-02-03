import React from 'react';
import { Select } from 'baseui/select';
import { BaseProvider, ThemeProvider } from 'baseui';
import { LocaleProvider } from 'baseui';

import { IDummyProps } from './types';
import { Button } from '../Button';
import { localeDossier } from './i18n';
import { Theme } from '../../Themes/epo/themeProvider/ThemeProvider';
import { overrides } from './overrides';

export const View = (props: IDummyProps) => {
	// TODO: what is this?
	const {
		value,
		onOpenClickHandler,
		error,
		loading,
		backspaceRemoves = false,
		creatable = true,
		isValidFormat,
	} = props;

	return (
		<BaseProvider theme={Theme}>
			<LocaleProvider locale={localeDossier}>
				<div style={{ display: 'flex' }} className={props.spacing}>
					<Select
						{...props}
						error={error}
						type={'search'}
						onBlurResetsInput={false}
						creatable={creatable}
						backspaceRemoves={backspaceRemoves}
						overrides={overrides}
					/>
					<Button
						noMargin
						theme="primary"
						shape="last"
						text="Open"
						disabled={error || !isValidFormat || props.disabled}
						isLoading={loading || false}
						// onClick={!(error || props.disabled) && onOpenClickHandler} //TODO: story6 issue
					/>
				</div>
			</LocaleProvider>
		</BaseProvider>
	);
};
