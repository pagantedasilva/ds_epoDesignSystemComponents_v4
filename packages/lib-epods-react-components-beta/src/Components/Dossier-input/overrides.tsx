import React from 'react';
import { Icon } from '../Icon';
import {
	dossierInputSearchIconContainerStyles,
	dossierInputPlaceholderStyles,
	dossierInputValueContainerStyles,
	dossierInputDropdownListItemStyles,
	dossierInputControlContainerStyles,
	dossierInputRootStyles,
} from './styles';

export const overrides = {
    ControlContainer: {
        style: ({ $isFocused, $error, $positive }: any) => {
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
        style: ({ $isHighlighted }: any) => {
            return { ...dossierInputDropdownListItemStyles($isHighlighted) };
        },
    },
    Root: {
        style: () => {
            return { ...dossierInputRootStyles() };
        },
    },
}