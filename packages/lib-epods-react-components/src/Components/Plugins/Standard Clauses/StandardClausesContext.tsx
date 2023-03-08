import React, { useRef, useState } from 'react';
import { Button } from '../../Button';
import { DialogFooter } from '../../Dialog';
import { Input } from '../../Input';
import { StatefulPanel } from '../../Panel';
import { Tooltip } from '../../Tooltip';
import { MIcon } from '../../Icon';
// import { useTranslation } from 'react-i18next';
import { StandardClauseItems, StandardClausesContentProps } from './types';
import { useStyletron } from 'styletron-react';

export const StandardClausesContent = ({
	handleClose,
	handleSave,
	standardCausesData,
}: StandardClausesContentProps) => {
	const itemEls = useRef<any[]>([]);
	const [css] = useStyletron();

	// const { t } = useTranslation();

	const [searchText, setSearchText] = useState<string>('');
	const [selected, setSelected] = useState<StandardClauseItems>();

	const [standardClauses, setStandardClauses] = useState(standardCausesData);

	const handleSaveText = () => {
		if (!selected) return;

		handleSave(selected.description);
		// handleSave(t(selected.description));
	};

	const handleSelectStandartClause = (value: StandardClauseItems, index: number) => {
		setSelected(value);
		// REVIEW:
		// itemEls.current[index].scrollIntoView({
		// 	behavior: 'smooth',
		// 	block: 'start',
		// 	inline: 'start',
		// });
	};

	const handleChangeSearchInput = (input: React.ChangeEvent<HTMLInputElement>) => {
		const subStr = input.target.value;

		setSearchText(input.target.value || '');

		if (!subStr.length) {
			setStandardClauses(standardCausesData);
			return;
		}

		const sc = standardClauses.filter(item => {
			const values = item.clauses.filter(row => {
				return row.title // t(row.title)
					.toLowerCase()
					.includes(subStr);
			});
			return !!values.length;
		});

		setStandardClauses([...sc]);
	};

	return (
		<div id="standard-clause-parent">
			<div>
				<div className="pb-m">
					<div>
						{/* 
							placeholder={t('STANDARD_CLAUSES::SEARCH')}
						 */}
						<Input
							id="standard-clause-search-input"
							placeholder={'Search'}
							onChange={handleChangeSearchInput}
							tabIndex={0}
							value={searchText}
						/>
					</div>
				</div>
				<div className="pb-l" id="accardionId">
					{standardClauses.map((item, index) => {
						return (
							<div key={index}>
								<StatefulPanel
									size="compact"
									rounded={
										index === 0
											? 'rounded-lg-first'
											: index === standardClauses.length - 1
											? 'rounded-lg-last'
											: 'rounded-0'
									}
									hideBorderBottom
									title={item.name} // t(item.name)
								>
									<ul
										style={{
											listStyleType: 'none',
											padding: 0,
											margin: 0,
										}}
									>
										{item.clauses.map((row, innerIndex) => {
											if (row.isDisabled) {
												return (
													<Tooltip
														id={`standard-tooltip-${innerIndex}`}
														content="No translation in procedural language available"
														key={`disabled-${innerIndex}`}
													>
														{/*  t(row.title) */}
														<div>{row.title}</div>
													</Tooltip>
												);
											} else {
												return (
													<li
														onClick={() => {
															handleSelectStandartClause(row, innerIndex);
														}}
														id={`details-link_${index}`}
														key={`selected-${innerIndex}`}
														className={
															'px-m2 py-s ' +
															css({
																':hover': {
																	border:
																		'2px solid var(--epods--color-border-focus) !important',
																	borderRadius: '4px !important',
																},
															})
														}
														style={{
															border: '2px solid transparent',
															cursor: 'pointer',
														}}
													>
														<div className="d-flex align-items-center">
															{selected?.id === row.id && (
																<MIcon
																	title="Global menu"
																	color="information"
																	icon="check"
																	className="ml-n-m2"
																/>
															)}
															{/* {t(row.title)} */}
															<span
																className={selected?.id === row.id ? 'ml-s' : 'ml-xs'}
																style={
																	selected?.id === row.id
																		? {
																				borderLeft: '2px solid transparent',
																		  }
																		: {}
																}
															>
																{row.title}
															</span>
														</div>
													</li>
												);
											}
										})}
									</ul>
								</StatefulPanel>
							</div>
						);
					})}
				</div>
				{selected && (
					<div style={{ padding: '25px 25px 15px', boxShadow: 'inset 0px 6px 6px -8px #000' }}>
						{/* t(selected.description) */}
						<div
							style={{
								border: '1px solid #dfe5e9',
								borderRadius: '3px',
								color: '#525252',
								height: '250px',
								padding: '5px',
								overflowY: 'auto',
							}}
						>
							{selected.description}
						</div>
					</div>
				)}
			</div>
			<DialogFooter id="standard-clause-dialog">
				<div></div>
				<div>
					<Button className="mr-s" onClick={handleClose} theme="secondary">
						{/* 
						{t('STANDARD_CLAUSES::CANCEL')}
						 */}
						{'Cancel'}
					</Button>
					<Button id="standard-clause-insertBtn" onClick={handleSaveText} disabled={!selected}>
						{/* 
						{t('STANDARD_CLAUSES::INSERT')}
						 */}
						{'Insert'}
					</Button>
				</div>
			</DialogFooter>
		</div>
	);
};
