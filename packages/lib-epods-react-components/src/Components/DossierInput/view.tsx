import React, { useState } from 'react';
import { DossierOption, IDummyProps } from './types';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { MIcon } from '../Icon';
import { Input } from 'baseui/input';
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
} from './styles';
import { Link } from '../Link';

import debounce from 'lodash/debounce';
import { useStyletron } from 'baseui';
import { FormControl } from '../Form-control';
import * as meta from '../../meta-data.json';

const NUMBER_OF_RECENT_DOSSIERS_DISPLAYED = 3;
const DOSSIER_ITEMS_LOCAL_STORAGE_KEY = 'dossierInputRecentItems';

const ModalSection = ({ dossiers = [], subtitle = 'Search', onSelectDossier, hideDossierIcon }: any) => {
	const [css] = useStyletron();

	return (
		<>
			<div className={`${css(modalSectionSubtitle())} border-bottom p-s`}>{subtitle}</div>
			{dossiers.map((result: any) => {
				return (
					<div
						className={`${css(selectionRow())}  p-xs my-s d-flex justify-content-between`}
						key={result.id || result.label}
						onClick={() => onSelectDossier(result)}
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
		<div className="p-s">
			<div className="pt-s">Oh! No search results found in your files</div>
			<div className={`${css(blueContainer())} d-flex flex-column p-m mt-m`}>
				<div className={`${css(boldSubtitle())} d-flex align-items-center`}>
					<MIcon size="4.8rem" icon="search" color={'var(--epods--color-text-primary-action)'} />

					<div className="overflow-hidden ml-s text-overflow-ellipsis">{`Do you want to do a search for "${inputValue}"?`}</div>
				</div>

				<div className="align-self-center">
					<Link
						tabIndex={0}
						aria-label="Link to nowhere"
						className="m-s d-flex align-items-center border-0"
						href={externalLink}
					>
						{externalLinkLabel}
						<MIcon
							size="1.8rem"
							icon="open_in_new"
							color="var(--epods--color-text-primary-action)"
							className="ml-xs"
						/>
					</Link>
				</div>
			</div>
		</div>
	);
};

const FirstUserModalContent = ({ externalLink }: any) => {
	const [css] = useStyletron();

	return (
		<div className="p-s">
			<div className="pt-s">Hi there! First time usage? No worries</div>
			<div className={`${css(blueContainer())} p-m mt-m`}>
				<div className={css(boldSubtitle())}>Examples of dossier formats:</div>

				<div className="mt-s">
					EX1612402, CN.201010135852.A, US2006000447A1, JP20090214944, PD=2002 AND IA=FIAT, TI ALL “green,
					energy”
				</div>
				<Link
					className="mt-xl align-self-baseline border-0"
					tabIndex={0}
					aria-label="Link to nowhere"
					href={externalLink}
				>
					Learn more
				</Link>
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
}: any) => {
	const [css] = useStyletron();
	const displaySearchResults = searchResult?.length;

	return (
		<div className={`${css(modalContainer())} border ml-xxs`}>
			{!!displaySearchResults && !firstUser && (
				<>
					<div className={`${css(modalBody())} overflow-auto pt-s px-s`}>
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
					<div
						className={`${css(
							modalFooter(),
						)} border-top mx-s d-flex justify-content-center align-items-center`}
					>
						<Link
							className="align-self-center d-flex align-items-center border-0 mb-xs"
							tabIndex={0}
							aria-label="Link to nowhere"
						>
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

	const debouncedSearch = React.useCallback(
		debounce(value => onSearchTrigger && onSearchTrigger(value), 500),
		[],
	);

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
		<div
			data-epo={`epo-dossier-input-${meta.version}`}
			part={`epo-datepicker-${meta.version}`}
			className={css(dossierContainer())}
			ref={ref}
			{...dataProps}
		>
			<FormControl
				positive={positive}
				overrides={{
					Label: { style: { display: 'none' } },
					Caption: { style: { display: 'none' } },
					ControlContainer: { style: { margin: '0' } },
				}}
			>
				<Input
					placeholder="Select or type..."
					aria-label="Search dossier"
					onChange={(event: any) => handleSearchChange(event.currentTarget.value)}
					overrides={inputOverrides({ disabled, readOnly }, {}, {}, {})}
					startEnhancer={
						<MIcon
							size="1.8rem"
							icon="epo_dossier_outline"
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
			</FormControl>

			{isModalOpen && (
				<DossierModal
					inputValue={inputValue}
					searchResult={filteredSearchResult}
					recentOpenedDossiers={recentDossiers}
					onSelectDossier={handleSelectDossier}
					firstUser={firstUser}
					hideDossierIcon={hideDossierIcon}
					externalLink={externalLink}
					externalLinkLabel={externalLinkLabel}
				></DossierModal>
			)}
		</div>
	);
});
