import React from 'react';
import { Select } from 'baseui/select';
import { BaseProvider, ThemeProvider } from 'baseui';
import { LocaleProvider } from 'baseui';

import { IDummyProps } from './types';
import { Theme } from '../../themes/epo/index';
import { Button } from 'components/button';
import { Icon } from '../icon';
import {
	dossierInputSearchIconContainerStyles,
	dossierInputPlaceholderStyles,
	dossierInputValueContainerStyles,
	dossierInputDropdownListItemStyles,
	dossierInputControlContainerStyles,
	dossierInputRootStyles,
} from './styles';
import { localeDossier } from './i18n';

const View = (props: IDummyProps) => {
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
						overrides={{
							ControlContainer: {
								style: ({ $isFocused, $error, $positive }) => {
									return { ...dossierInputControlContainerStyles($error, $positive, $isFocused) };
								},
							},
							SearchIcon: {
								component: () => {
									return <Icon icon={'search'} for="button" color="white" />;
								},
							},
							SearchIconContainer: {
								style: () => {
									return { ...dossierInputSearchIconContainerStyles() };
								},
							},
							Placeholder: {
								style: () => {
									return { ...dossierInputPlaceholderStyles() };
								},
							},
							ValueContainer: {
								style: () => {
									return { ...dossierInputValueContainerStyles() };
								},
							},
							DropdownListItem: {
								style: ({ $isHighlighted }) => {
									return { ...dossierInputDropdownListItemStyles($isHighlighted) };
								},
							},
							Root: {
								style: () => {
									return { ...dossierInputRootStyles() };
								},
							},
						}}
					/>
					<Button
						noMargin
						theme="normal primary last"
						text="Open"
						disabled={error || !isValidFormat || props.disabled}
						isLoading={loading || false}
						onClick={!(error || props.disabled) && onOpenClickHandler}
					/>
				</div>
			</LocaleProvider>
		</BaseProvider>
	);
};

export default View;
