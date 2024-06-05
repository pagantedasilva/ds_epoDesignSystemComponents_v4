import { useStyletron } from '@epo/epods-react-components-neutral/src/Themes';
import React, { useContext, useState } from 'react';
import { CorporateHeaderContext } from '../..';
import { closedMenuRootStyles, menuRootStyles, openedMenuRootStyles } from '../../styles';
import { CorporateHeaderStandardProps } from '../../types';

export const CorporateHeaderMenu: React.FC<CorporateHeaderStandardProps> = () => {
	const [css] = useStyletron();
	const context = useContext(CorporateHeaderContext);

	if (!context) {
		throw new Error('CorporateHeaderMenu must be used within a CorporateHeader');
	}

	const { isOpened } = context;

	return (
		<div
			className={css({
				...menuRootStyles,
				...(isOpened ? openedMenuRootStyles : closedMenuRootStyles),
			})}
		>
			<CorporateHeaderMenuLevel1 />
			<CorporateHeaderMenuLevel2 />
			<CorporateHeaderMenuLevel3 />
		</div>
	);
};

const CorporateHeaderMenuLevel1: React.FC<CorporateHeaderStandardProps> = () => {
	const [css] = useStyletron();
	const context = useContext(CorporateHeaderContext);

	if (!context) {
		throw new Error('CorporateHeaderMenuLevel1 must be used within a CorporateHeader');
	}

	const { level1Items } = context;

	return <div>{level1Items}</div>;
};

const CorporateHeaderMenuLevel2: React.FC<CorporateHeaderStandardProps & { show: boolean }> = () => {
	const [css] = useStyletron();
	const context = useContext(CorporateHeaderContext);

	if (!context) {
		throw new Error('CorporateHeaderMenuLevel2 must be used within a CorporateHeader');
	}

	const { selectedLevel1Props } = context;

	return (
		<div>
			<div>{selectedLevel1Props?.value}</div>
			<div>{selectedLevel1Props?.children}</div>
		</div>
	);
};

const CorporateHeaderMenuLevel3: React.FC<CorporateHeaderStandardProps & { show: boolean }> = () => {
	const [css] = useStyletron();
	const context = useContext(CorporateHeaderContext);

	if (!context) {
		throw new Error('CorporateHeaderMenuLevel3 must be used within a CorporateHeader');
	}

	const { selectedLevel2Props } = context;

	return (
		<div>
			<div>{selectedLevel2Props?.value}</div>
			<div>{selectedLevel2Props?.children}</div>
		</div>
	);
};
