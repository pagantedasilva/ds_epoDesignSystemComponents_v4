import { useStyletron } from '@epo/epods-react-components-neutral/src/Themes';
import React, { useContext, useState, useEffect } from 'react';
import { CorporateHeaderContext } from '../..';
import {
	closedRootStyles,
	rootStyles,
	openedRootStyles,
	menuCommonStyles,
	contentWrapperStyles,
	showMenuStyles,
	showMenu1Styles,
	hideMenuStyles,
	hideMenu1Styles,
} from './styles';
import { CorporateHeaderStandardProps } from '../../types';
import CorporateHeaderNavigationItemView from '../../views/NavigationItemView';

export const CorporateHeaderMenu: React.FC<CorporateHeaderStandardProps> = () => {
	const [css] = useStyletron();
	const context = useContext(CorporateHeaderContext);

	if (!context) {
		throw new Error('CorporateHeaderMenu must be used within a CorporateHeader');
	}

	const { isOpened } = context;

	useEffect(() => {
		let openedMenu = 1;
		if (context.selectedLevel2Props?.children) {
			openedMenu = 3;
		} else if (context.selectedLevel1Props?.children) {
			openedMenu = 2;
		}
		context.setSelectedMenu(openedMenu);
	}, [context.level1Items, context.selectedLevel1Props, context.selectedLevel2Props]);

	return (
		<div
			className={css({
				...rootStyles,
				...(isOpened ? openedRootStyles : closedRootStyles),
			})}
		>
			<div className={css({ ...contentWrapperStyles })}>
				<CorporateHeaderMenuLevel1 />
				<CorporateHeaderMenuLevel2 />
				<CorporateHeaderMenuLevel3 />
			</div>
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

	return (
		<div
			className={css({
				...menuCommonStyles,
				...(context.selectedMenu === 1 ? showMenu1Styles : hideMenu1Styles),
			})}
		>
			{level1Items}
		</div>
	);
};

const CorporateHeaderMenuLevel2: React.FC<CorporateHeaderStandardProps & { show: boolean }> = () => {
	const [css] = useStyletron();
	const context = useContext(CorporateHeaderContext);

	if (!context) {
		throw new Error('CorporateHeaderMenuLevel2 must be used within a CorporateHeader');
	}

	const { selectedLevel1Props } = context;

	const onPreviousClick = () => {
		context.setSelectedLevel1Props([]);
		context.setSelectedLevel2Props([]);
	};

	return (
		<>
			{selectedLevel1Props?.children && (
				<div
					className={css({
						...menuCommonStyles,
						...(context.selectedMenu === 2 ? showMenuStyles : hideMenuStyles),
					})}
				>
					{selectedLevel1Props?.value && (
						<CorporateHeaderNavigationItemView
							value={selectedLevel1Props?.value}
							isPrevious
							onClick={onPreviousClick}
						/>
					)}
					<div>{selectedLevel1Props?.children}</div>
				</div>
			)}
		</>
	);
};

const CorporateHeaderMenuLevel3: React.FC<CorporateHeaderStandardProps & { show: boolean }> = () => {
	const [css] = useStyletron();
	const context = useContext(CorporateHeaderContext);

	if (!context) {
		throw new Error('CorporateHeaderMenuLevel3 must be used within a CorporateHeader');
	}

	const { selectedLevel2Props } = context;

	const onPreviousClick = () => {
		context.setSelectedLevel2Props([]);
	};

	return (
		<>
			{selectedLevel2Props?.children && (
				<div
					className={css({
						...menuCommonStyles,
						...(context.selectedMenu === 3 ? showMenuStyles : hideMenuStyles),
					})}
				>
					{selectedLevel2Props?.value && (
						<CorporateHeaderNavigationItemView
							value={selectedLevel2Props?.value}
							isPrevious
							onClick={onPreviousClick}
						/>
					)}
					<div>{selectedLevel2Props?.children}</div>
				</div>
			)}
		</>
	);
};
