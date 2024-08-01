import React from 'react';
import { CorporateStatefulPanelProps } from '../Panel/types';

export type IHeadline = {
	checked: boolean;
	id: string;
};

export type HeadlinesContextType = {
	headlinesList: IHeadline[];
	setHeadlinesList: React.Dispatch<React.SetStateAction<IHeadline[]>>;
};

export type HeadlinesPanelProps = {
	children: React.ReactNode;
	checked?: boolean;
	headline: string;
	description: string;
	separatorText?: string;
} & Omit<CorporateStatefulPanelProps, 'hideSeparator'>;

export type HeadlineProps = {
	checked?: boolean;
	id?: string;
	headline?: React.ReactNode | string;
	description?: React.ReactNode | string;
	onChange?: React.ChangeEventHandler<HTMLInputElement> & React.FormEventHandler<HTMLInputElement>;
};
