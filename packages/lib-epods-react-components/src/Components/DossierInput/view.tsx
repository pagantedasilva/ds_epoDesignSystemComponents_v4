import React, { useCallback, useState } from 'react';
import { DossierOption, IDummyProps } from './types';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { MIcon } from '../Icon';
//import { Input } from 'baseui/input';
import { overrides as inputOverrides } from '../Input/overrides';
import {
	blueContainer,
	boldSubtitle,
	selectionRow,
	modalSectionSubtitle,
	modalContainer,
	modalFooter,
	dossierContainer,
	pointerCursor,
	modalBody,
	noResultsBoldText,
	modalContent,
	modalHeaderText,
	externalLinkCenter,
	externalLinkLeft,
	firstUserExamples,
} from './styles';
import { Link } from '../Link';

import debounce from 'lodash/debounce';
import { FormControl } from '../Form-control';
import { useStyletron } from '../../Themes';
import { Popover, StatefulPopover } from '../Popover';
import { Input } from '../Input';
import { marginSize, paddingSize } from '../../Utilities/utils/Theming';
import { useFocusManager } from '../../Lib/FocusManager';

// TODO: GENERAL REFACTOR :: MOVE LOGIC TO index.tsx

const NUMBER_OF_RECENT_DOSSIERS_DISPLAYED = 3;
const DOSSIER_ITEMS_LOCAL_STORAGE_KEY = 'dossierInputRecentItems';

const ModalSection = ({ dossiers = [], subtitle = 'Search', onSelectDossier, hideDossierIcon }: any) => {
	const [css] = useStyletron();

	return (
		<>
			<div className={css(modalSectionSubtitle())}>{subtitle}</div>
			{dossiers.map((result: any) => {
				return (
					<div
						className={css(selectionRow())}
						key={result.id || result.label}
						onClick={() => onSelectDossier(result)}
						role="button"
						tabIndex={0}
					>
						{result.label}
						{!hideDossierIcon && (
							<MIcon size="1.8rem" icon="open_in_new" color="var(--epods--color-text-primary)" />
						)}
					</div>
				);
			})}
		</>
	);
};

const NoResultsModalContent = ({ inputValue, externalLinkLabel = 'Go to Ansera', externalLink }: any) => {
	const [css] = useStyletron();

	return (
		<div className={css(modalContent())}>
			<div className={css(modalHeaderText())}>Oh! No search results found in your files</div>
			<div className={css(blueContainer())}>
				<div className={css(boldSubtitle())}>
					<MIcon size="4.8rem" icon="search" color={'var(--epods--color-text-primary-action)'} />

					<div className={css(noResultsBoldText())}>{`Do you want to do a search for "${inputValue}"?`}</div>
				</div>

				<div className={css(externalLinkCenter())}>
					<Link tabIndex={0} aria-label="Link to nowhere" href={externalLink} iconAfter={'open_in_new'}>
						{externalLinkLabel}
					</Link>
				</div>
			</div>
		</div>
	);
};

const FirstUserModalContent = ({ externalLink }: any) => {
	const [css] = useStyletron();

	return (
		<div className={css(modalContent())}>
			<div className={css(modalHeaderText())}>Hi there! First time usage? No worries</div>
			<div className={css(blueContainer())}>
				<div className={css(boldSubtitle())}>Examples of dossier formats:</div>

				<div className={css(firstUserExamples())}>
					EX1612402, CN.201010135852.A, US2006000447A1, JP20090214944, PD=2002 AND IA=FIAT, TI ALL “green,
					energy”
				</div>
				<div className={css(externalLinkLeft())}>
					<Link tabIndex={0} aria-label="Link to nowhere" href={externalLink}>
						Learn more
					</Link>
				</div>
			</div>
		</div>
	);
};

const DossierModal = ({
	firstUser,
	inputValue,
	onSelectDossier,
	recentOpenedDossiers,
	searchResult,
	hideDossierIcon,
	externalLink,
	externalLinkLabel,
	keyUpHandler
}: any) => {
	const [css] = useStyletron();
	const displaySearchResults = searchResult?.length;

	return (
		<div className={css(modalContainer())} data-epo="epo-dossier-input" onKeyUp={(event) => keyUpHandler(event)}>
			{!!displaySearchResults && !firstUser && (
				<>
					<div className={css(modalBody())}>
						{!!recentOpenedDossiers?.length && (
							<ModalSection
								dossiers={recentOpenedDossiers}
								subtitle="Recent"
								onSelectDossier={onSelectDossier}
								hideDossierIcon={hideDossierIcon}
							></ModalSection>
						)}
						<ModalSection
							dossiers={searchResult}
							subtitle="Search"
							onSelectDossier={onSelectDossier}
							hideDossierIcon={hideDossierIcon}
						></ModalSection>
					</div>
					<div className={css(modalFooter())}>
						<Link tabIndex={0} aria-label="Link to nowhere">
							See all results
						</Link>
					</div>
				</>
			)}

			{!displaySearchResults && !firstUser && (
				<NoResultsModalContent
					inputValue={inputValue}
					externalLinkLabel={externalLinkLabel}
					externalLink={externalLink}
				/>
			)}

			{firstUser && <FirstUserModalContent externalLink={externalLink} />}
		</div>
	);
};

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
	const {
		searchResult = [],
		recentOpenedDossiers,
		disabled,
		onSearchTrigger,
		onSelectDossier,
		initialSearchValue = '',
		firstUser,
		positive,
		error,
		readOnly,
		hideDossierIcon,
		externalLink,
		externalLinkLabel,
	} = props;
	const [css] = useStyletron();
	const { dataProps } = getHTMLAttributes(props);
	const localStorageDossiersString = localStorage.getItem(DOSSIER_ITEMS_LOCAL_STORAGE_KEY);
	const localStorageDossiers =
		localStorageDossiersString && (JSON.parse(localStorageDossiersString) as DossierOption[]);

	const [inputValue, setInputValue] = useState<any>(initialSearchValue);
	const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
	const [recentDossiers, setRecentDossiers] = useState<DossierOption[]>(
		recentOpenedDossiers || localStorageDossiers || [],
	);

	const positionRef = React.useRef(null);

	const debouncedSearch = React.useCallback(
		debounce((value: any) => onSearchTrigger && onSearchTrigger(value), 500),
		[],
	);

	const keyUpHandler = (event: any) => {
		if (event.key === 'ArrowUp') {
			setIsModalOpen(false)
		}
		if (event.key === 'ArrowDown') {
			setIsModalOpen(true)
		}
	}
	const keyUpEscHandler = (event: any) => {
		if (event.key === 'Escape') {
			setIsModalOpen(false)
		}
	}

	const handleSearchChange = (searchText: string) => {
		setInputValue(searchText);
		onSearchTrigger && debouncedSearch(searchText);

		if (!isModalOpen && searchText) setIsModalOpen(true);
	};

	const filteredSearchResult = onSearchTrigger
		? searchResult
		: searchResult.filter(x => x.label?.toLowerCase().includes(inputValue.toLowerCase()));

	const handleSelectDossier = (selectedDossier: DossierOption) => {
		onSelectDossier(selectedDossier);
		setIsModalOpen(false);
		setInputValue(selectedDossier.label);

		const shouldHandleRecentDossiersExternally = !!recentOpenedDossiers;

		if (recentDossiers?.find(dossier => dossier.id === selectedDossier.id)) return;

		if (!shouldHandleRecentDossiersExternally) {
			const newDossiers =
				recentDossiers?.length === 3
					? [...recentDossiers?.slice(1, NUMBER_OF_RECENT_DOSSIERS_DISPLAYED), selectedDossier]
					: [...recentDossiers, selectedDossier];

			setRecentDossiers(newDossiers);

			localStorage.setItem(DOSSIER_ITEMS_LOCAL_STORAGE_KEY, JSON.stringify(newDossiers));
		}
	};

	return (
		<Popover
			content={() => <DossierModal
				keyUpHandler={keyUpEscHandler}
				inputValue={inputValue}
				searchResult={filteredSearchResult}
				recentOpenedDossiers={recentDossiers}
				onSelectDossier={handleSelectDossier}
				firstUser={firstUser}
				hideDossierIcon={hideDossierIcon}
				externalLink={externalLink}
				externalLinkLabel={externalLinkLabel}
			></DossierModal>}
			isOpen={isModalOpen}
			//placement="bottom"
			onClickOutside={() => setIsModalOpen(false)}
			showArrow={false}
			mountNode={positionRef.current || undefined}
			overrides={{
				Inner: {
					style: {
						backgroundColor: 'white',
						color: 'var(--epods--color-grey-950)',
						...marginSize('0', '0', '0', '0'),
						...paddingSize('0', '0', '0', '0'),
					},
				},
			}} >
			<div
				data-epo={`epo-dossier-input`}
				part={`epo-datepicker`}
				className={css(dossierContainer())}
				ref={ref}
				{...dataProps}
			>
				<Input
					placeholder="Select or type..."
					aria-label="Search dossier"
					onChange={(event: any) => handleSearchChange(event.currentTarget.value)}
					onFocus={() => !disabled && setIsModalOpen(true)}
					onKeyUp={event => keyUpHandler(event)}
					className={css({ width: 'var(--epods--dossier-input-width)', maxWidth: 'var(--epods--dossier-input-width)' })}
					startEnhancer={
						<MIcon
							size="1.8rem"
							icon="folder"
							color={
								props.disabled
									? 'var(--epods--color-blue-200)'
									: 'var(--epods--color-text-primary-action)'
							}
						/>
					}
					endEnhancer={
						<>
							{!disabled && !readOnly && (
								<MIcon
									icon="close"
									size="1.8rem"
									color={
										props.disabled
											? 'var(--epods--color-text-disabled)'
											: 'var(--epods--color-text-primary)'
									}
									aria-hidden="true"
									// @ts-ignore
									focusable="false"
									onClick={() => handleSearchChange('')}
									className={css(pointerCursor(props))}
								/>
							)}
							<MIcon
								icon="expand_more"
								size="1.8rem"
								color={
									props.disabled
										? 'var(--epods--color-text-disabled)'
										: 'var(--epods--color-text-primary)'
								}
								aria-hidden="true"
								aria-label="Open modal"
								// @ts-ignore
								focusable="false"
								onClick={() => !disabled && setIsModalOpen(!isModalOpen)}
								className={css(pointerCursor(props))}
							/>
						</>
					}
					value={inputValue}
					disabled={disabled}
					error={error}
				/>
				<span ref={positionRef}></span>
			</div>
		</Popover>
	);
});
