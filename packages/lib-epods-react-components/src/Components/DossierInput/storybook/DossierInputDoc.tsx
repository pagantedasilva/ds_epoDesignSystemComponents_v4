import React, { FC } from 'react';
import { DossierInput } from '../index';
import { ISmartCustomProps } from '../types';

export interface IPropTypes extends ISmartCustomProps {}

export const DocDossierInput: FC<IPropTypes> = props => {
	// @ts-ignore
	return <DossierInput {...props} />;
};

export default React.memo(DossierInput);
