import React, { FC } from 'react';
import { DossierInput as DocDossierInput } from '../index';
import { ISmartCustomProps } from '../types';

export interface IPropTypes extends ISmartCustomProps {}

export const DossierInput: FC<IPropTypes> = props => {
	// @ts-ignore
	return <DocDossierInput {...props} />;
};

export default React.memo(DossierInput);
