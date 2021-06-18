import React from 'react';
import { useReactToPrint } from 'react-to-print';
import { useKeyboardManagerState } from '../hooks/useKeyboardManagerState';
import { KeyboardShortcutState } from '../redux/types';
import { serializeShortcuts } from '../utils/serializeShortcuts';
import { InputCaptureKeyboardShortcut } from './InputCaptureKeyboardShortcut';
import { StringWithMatches } from './StringWithMatches';
import { downloadObjectAsJson } from '../utils/downloadBlob';
import { groupBy } from '../utils/groupBy';
import { useFullTextSearch, ResultItem } from '../hooks/useFullTextSearch';
import { fileChangeEventHandler } from '../utils/fileChangeEventHandler';
import { getPotencialConflict } from '../redux/reducer';
import { Conflict } from '../redux/types';
import { Shortcut } from './Shortcut';
import { Toggle } from '../../../Components/Toggle';
import { Input } from '../../../Components/Input';
import { Button } from '../../../Components/Button';
import { Notification } from '../../../Components/Notification';
import { MIcon } from '../../../Components/Icon';
import { Dialog, DialogFooter } from '../../../Components/Dialog';
import { StatelessAccordion, Panel, PanelProps } from 'baseui/accordion';

import { styled } from 'baseui';
import { borderStyle, marginSize, paddingSize } from '../../../Utilities/utils/Theming';
import { StyleObject } from 'styletron-standard';
import { StatefulPopover as CustomStatefulPopover } from '../../../Components/Popover';
import { StatefulMenu } from 'baseui/menu';
import { useStyletron } from 'styletron-react';
import { StatefulTooltip } from '../../../Components/Tooltip/viewStateful';
import { focusRing } from '../../../Themes/base/focusRing';

const Aside = styled('aside', {
	overflowY: 'hidden',
	display: 'flex',
	flexDirection: 'column',
	color: 'var(--epods--color-bluegrey-950)',

	// TODO: this needs to be integrated with the header panels
	border: '1px solid var(--epods--color-bluegrey-100)',
	background: 'white',
	width: '350px',
	height: '100vh',
	position: 'fixed',
	right: 0,
	top: 0,
	bottom: 0,
});

const ButtonClose = styled('button', {
	background: 'none',
	display: 'flex',
	...borderStyle('none'),
	...paddingSize('0', '0', '0', '0'),
} as StyleObject);

const ShortcutsScrollableContainer = styled('div', {
	overflowY: 'auto',
	flex: '1 1 auto',
	borderTop: '1px solid var(--epods--color-bluegrey-100)',
});

const ShortcutsActions = styled('div', {
	display: 'flex',
	alignItems: 'center',
	padding: 'var(--epods--space-inset-m)',
	borderTop: '1px solid var(--epods--color-bluegrey-100)',
});

const GroupName = styled('h3', {
	fontSize: 'var(--epods--font-size-p)',
	lineHeight: 'var(--epods--line-height-p)',
	fontFamily: 'var(--epods--font-secondary-semibold)',
});

type GroupedItem = Record<string, ResultItem<KeyboardShortcutState>[]>;
const UnstyledList = styled('ul', {
	listStyleType: 'none',
	...marginSize('0', '0', '0', '0'),
	...paddingSize('0', '0', '0', '0'),
});

export const CustomStatelessAccordion: React.FC<{
	expanded: React.Key[];
	setExpanded: (value: React.SetStateAction<React.Key[]>) => void;
}> = ({ children, expanded, setExpanded }) => {
	return (
		<StatelessAccordion
			accordion={false}
			expanded={expanded}
			onChange={({ key, expanded }) => {
				console.log(key, expanded);
				setExpanded(expanded);
			}}
			overrides={{
				Root: {
					style: {
						marginTop: 0,
						marginBottom: 0,
						marginLeft: 0,
						marginRight: 0,
					},
				},
				Content: {
					style: {
						...borderStyle('none'),
						...paddingSize('0', '0', '0', '0'),
						backgroundColor: 'none',
					} as StyleObject,
				},
				Header: {
					style: {
						flexDirection: 'row-reverse',
						justifyContent: 'flex-end',
						color: 'var(--epods--color-grey-950)',

						fontSize: 'var(--epods--font-size-p)',
						lineHeight: 'var(--epods--line-height-p)',
						fontFamily: 'var(--epods--font-secondary-semibold)',
						':hover': {
							color: 'var(--epods--color-grey-950)',
						},
						...borderStyle('none'),
						...paddingSize('8px', '16px', '8px', '16px'),
					} as StyleObject,
				},
				ToggleIcon: {
					style: {
						marginRight: '4px',
					},
					// @ts-ignore
					component: (props: { $expanded?: boolean }) => {
						return (
							<MIcon
								size={'18px'}
								aria-hidden="true"
								icon={props.$expanded ? 'keyboard_arrow_down' : 'keyboard_arrow_right'}
								className={'mr-xs'}
							/>
						);
					},
					// style: {
					// 	display: 'none',
					// },
				},
			}}
		>
			{children}
		</StatelessAccordion>
	);
};

const CustomPanel: React.FC<PanelProps> = props => (
	<Panel
		{...props}
		onKeyDown={event => {
			const selfItem = event.target as HTMLDivElement | null;
			if (!selfItem) {
				return;
			}
			const selfLi = selfItem.closest('li');

			if (!selfLi) {
				return;
			}

			let elementToFocus: HTMLButtonElement | null = null;

			if (event.key === 'ArrowDown') {
				elementToFocus = selfLi.nextSibling?.firstChild as HTMLButtonElement;
			}
			if (event.key === 'ArrowUp') {
				elementToFocus = selfLi.previousSibling?.firstChild as HTMLButtonElement;
			}

			if (event.key === 'Home') {
				elementToFocus = selfLi.parentElement?.firstChild?.firstChild as HTMLButtonElement;
			}

			if (event.key === 'End') {
				elementToFocus = selfLi.parentElement?.lastChild?.firstChild as HTMLButtonElement;
			}

			if (elementToFocus) {
				elementToFocus.focus();
				event.preventDefault();
			}
		}}
	/>
);

export const ShortcutsPanel: React.FC<{
	onClose: () => void;
	id?: string;
}> = ({ onClose, id: parentId }) => {
	const ref = React.useRef<HTMLInputElement | null>(null);
	const { state, dispatch } = useKeyboardManagerState();
	const handlePrint = useReactToPrint({
		content: () => selfRef.current,
	});
	const [conflict, setConflict] = React.useState<Conflict | null>(null);

	const shortcuts = Object.values(state.shortcuts);
	const { results, inputProps } = useFullTextSearch<KeyboardShortcutState>({
		items: Object.values(state.shortcuts),
		key: 'name',
	});
	const groups = Array.from(new Set(shortcuts.map(s => s.group || 'General')));
	const [groupedResults, setGroupedResults] = React.useState<GroupedItem>({});
	const [savedNotificationId, setSavedNotificationId] = React.useState<string | null>(null);
	React.useEffect(() => {
		const newGroupedResult = groupBy(results, i => i.item.group || 'General');
		setGroupedResults(newGroupedResult);

		setExpanded(Object.keys(newGroupedResult));
	}, [results]);

	function exportShortcuts() {
		downloadObjectAsJson('shortcuts.json', serializeShortcuts(state));
	}

	async function importShortcuts(event: React.ChangeEvent<HTMLInputElement>) {
		const shortcuts = await fileChangeEventHandler<Record<string, { isActive: boolean; keys: string }>>(event);
		if (shortcuts) {
			dispatch({ type: 'IMPORT_SHORTCUTS', payload: { contents: shortcuts } });
			// @ts-ignore
			document.dispatchEvent(
				new CustomEvent('ds-keyboard-shortcuts-import', {
					bubbles: true, // bubble event to containing elements
					composed: true, // let the event pass through the shadowDOM boundary
					detail: {
						id: parentId,
						payload: { contents: shortcuts },
					},
				}),
			);
		}
	}

	const selfRef = React.useRef<HTMLDivElement | null>(null);

	function conflictDiscard() {
		setConflict(null);
	}

	function focusOnShortcutResetButton(id: string) {
		setTimeout(() => {
			const resetButton = document.getElementById(`input-capture-reset-${id}`);
			console.log('resetButton', resetButton);
			resetButton?.focus();
		}, 100);
	}

	function conflictResolve() {
		if (!conflict) {
			return;
		}
		focusOnShortcutResetButton(conflict.id);

		dispatch({ type: 'OVERRIDE_CONNFLICT', payload: conflict });
		// @ts-ignore
		document.dispatchEvent(
			new CustomEvent('ds-keyboard-shortcuts-override-conflict', {
				bubbles: true, // bubble event to containing elements
				composed: true, // let the event pass through the shadowDOM boundary
				detail: {
					id: parentId,
					payload: { conflict },
				},
			}),
		);
		setConflict(null);
	}

	const [expanded, setExpanded] = React.useState<React.Key[]>(groups.map(group => group ?? 'General'));
	const items = [
		{
			id: 'print',
			label: 'Print',
		},
		{
			id: 'reset-all',
			label: 'Reset all shortcuts to default',
		},
	];

	return (
		<>
			<Aside ref={selfRef}>
				<div className="px-m py-m">
					<div className="d-flex justify-content-end">
						<ButtonClose
							className="print:hidden"
							type="button"
							onClick={() => {
								onClose();
							}}
						>
							<MIcon icon="close" aria-hidden="true" size="24px" />
							<span className="sr-only">Close</span>
						</ButtonClose>
					</div>
					<h2 className="h3 mb-s">Keyboard Shortcuts</h2>
					<Input placeholder="Search shortcuts" aria-label="Real label" iconBefore="search" {...inputProps} />
				</div>

				<ShortcutsScrollableContainer className="py-m">
					{shortcuts.length > 0 ? (
						<div className="space-y-4">
							<CustomStatelessAccordion expanded={expanded} setExpanded={setExpanded}>
								{groups.map((group, index) => (
									<CustomPanel key={group ?? 'General'} title={group ?? 'General'}>
										<UnstyledList role="list" className="px-m pb-m">
											{(groupedResults[group] ?? []).map(({ item, matches }) => {
												const itemState = state.shortcuts[item.id];
												const { id, name, isDesactivatable, isOverridable } = item;
												return (
													<li key={id} className="pl-s d-block">
														<div className="d-flex align-items-center">
															<label
																className={'flex-grow-1 line-clamp-2 mr-m'}
																htmlFor={`shortcut-is-in-page-${id}`}
																title={name}
															>
																{/* @ts-ignore */}
																<StringWithMatches text={name} matches={matches} />
															</label>
															{/* <pre>{JSON.stringify(`${keys}-${initialKeys}`, null, 2)}</pre> */}
															<InputCaptureKeyboardShortcut
																state={state.shortcuts[item.id]}
																aria-label="Shortcut"
																className="mr-m"
																isOverridable={isOverridable}
																hasConflict={
																	conflict?.id === id ||
																	conflict?.conflictingKey === id
																}
																resetButtonProps={{
																	id: `input-capture-reset-${id}`,
																	onClick: () => {
																		dispatch({
																			type: 'RESET_SHORTCUT_KEYS',
																			payload: { id },
																		});
																		// @ts-ignore
																		document.dispatchEvent(
																			new CustomEvent(
																				'ds-keyboard-shortcuts-reset-keys',
																				{
																					bubbles: true, // bubble event to containing elements
																					composed: true, // let the event pass through the shadowDOM boundary
																					detail: {
																						id: parentId,
																						payload: { id },
																					},
																				},
																			),
																		);
																	},
																}}
																onComplete={value => {
																	const potencialConflict = getPotencialConflict(
																		state,
																		id,
																		value,
																	);
																	if (potencialConflict) {
																		setConflict({
																			type: 'KEYS',
																			id,
																			keys: value,
																			conflictingKey: potencialConflict,
																		});
																		// alert('conflict bro');
																	} else {
																		dispatch({
																			type: 'SET_SHORTCUT_KEYS',
																			payload: { id, keys: value },
																		});

																		// @ts-ignore
																		document.dispatchEvent(
																			new CustomEvent(
																				'ds-keyboard-shortcuts-set-keys',
																				{
																					bubbles: true, // bubble event to containing elements
																					composed: true, // let the event pass through the shadowDOM boundary
																					detail: {
																						id: parentId,
																						payload: {
																							id,
																							keys: value,
																						},
																					},
																				},
																			),
																		);
																		setSavedNotificationId(id);
																	}
																}}
															/>
															<Toggle
																id={`shortcut-is-in-page-${id}`}
																name={`${id}-isInPage`}
																// @ts-ignore
																aria-label={`Disable shortcut: ${name}`}
																disabled={isDesactivatable === false}
																onChange={() => {
																	const potencialConflict = getPotencialConflict(
																		state,
																		id,
																	);
																	if (potencialConflict) {
																		setConflict({
																			type: 'ACTIVE',
																			id,
																			conflictingKey: potencialConflict,
																		});
																	} else {
																		dispatch({
																			type: 'TOGGLE_IS_ACTIVE',
																			payload: { id },
																		});

																		// @ts-ignore
																		document.dispatchEvent(
																			new CustomEvent(
																				'ds-keyboard-shortcuts-toggle-is-active',
																				{
																					bubbles: true, // bubble event to containing elements
																					composed: true, // let the event pass through the shadowDOM boundary
																					detail: {
																						id: parentId,
																						payload: { id },
																					},
																				},
																			),
																		);
																	}
																}}
																checked={itemState.isActive}
																innerLabels={['On', 'Off']}
															>
																<span className="sr-only">Disable shortcut</span>
															</Toggle>
														</div>
														{savedNotificationId === id ? (
															// TODO: change to dialoog which already has a backdrop
															<Notification
																text={'Shortcut updated'}
																theme="positive"
																autoHideDuration={1000}
																onClose={() => {
																	setSavedNotificationId(null);
																}}
															/>
														) : null}
													</li>
												);
											})}
										</UnstyledList>
									</CustomPanel>
								))}
							</CustomStatelessAccordion>
						</div>
					) : (
						<p>No shortcuts</p>
					)}
					{results.length === 0 ? (
						<p>
							No shortcuts found for <em>"{inputProps.value}"</em>asdaklsjd.
						</p>
					) : null}
				</ShortcutsScrollableContainer>
				<ShortcutsActions className="print:hidden">
					<Button className="mr-s" onClick={exportShortcuts} theme="tertiary">
						Export
					</Button>
					<Button
						className="mr-auto"
						onClick={() => {
							if (ref.current) {
								ref.current.click();
							}
						}}
						theme="tertiary"
					>
						Import
					</Button>
					<input
						ref={ref}
						type="file"
						name="shortcuts"
						aria-label="select shortcuts file"
						onChange={importShortcuts}
						className="sr-only"
					/>

					<CustomStatefulPopover
						className="p-0"
						placement="topRight"
						showArrow={false}
						dismissOnEsc={true}
						dismissOnClickOutside={true}
						renderAll={false}
						accessibilityType="menu"
						autoFocus={true}
						focusLock={true}
						overrides={{
							Inner: {
								style: {
									background: 'var(--epods--color-white)',
								},
							},
						}}
						content={({ close }) => (
							<StatefulMenu
								items={items}
								onItemSelect={({ item }) => {
									close();
									if (item.id === 'print') {
										handlePrint && handlePrint();
										return;
									}

									if (item.id === 'reset-all') {
										dispatch({ type: 'RESET_ALL_SHORTCUT_KEYS' });
										// @ts-ignore
										document.dispatchEvent(
											new CustomEvent('ds-keyboard-shortcuts-reset-all', {
												bubbles: true, // bubble event to containing elements
												composed: true, // let the event pass through the shadowDOM boundary
												detail: {
													id: parentId,
													payload: {},
												},
											}),
										);
										return;
									}
								}}
								overrides={{
									List: {
										style: {
											boxShadow: 'none',
											...focusRing,
										},
										props: {
											className: 'shadow rounded p-xs',
										},
									},
									ListItem: {
										props: {
											className: 'rounded',
										},
										style: ({ $isHighlighted }) => ({
											fontSize: 'var(--epods--font-size-h3)',
											fontFamily: 'var(--epods--font-secondary)',
											fontWeight: 'normal',
											background: 'var(--epods--color-white) !important',
											color: 'var(--epods--color-grey-950)',
											boxShadow: $isHighlighted ? '0px 0px 1px 1px currentColor' : 'none',
											position: $isHighlighted ? 'relative' : 'static',
										}),
									},
								}}
							/>
						)}
					>
						<StatefulTooltip content={<span>More Actions</span>} placement="left">
							<div className="d-inline ">
								<Button theme="tertiary" className="px-xs" tabIndex={0}>
									<MIcon icon="more_vert" />
								</Button>
							</div>
						</StatefulTooltip>
					</CustomStatefulPopover>
				</ShortcutsActions>
			</Aside>

			{conflict ? (
				<>
					<Dialog
						// we deal with it manually
						// @ts-ignore
						returnFocus={false}
						icon="warning"
						kind="warning"
						header={
							conflict.type === 'KEYS' ? (
								<>
									<Shortcut>{conflict.keys}</Shortcut> already used in another active shortcut.
								</>
							) : (
								<>
									A shortcut with keys{' '}
									<Shortcut>{state.shortcuts[conflict.conflictingKey].keys}</Shortcut> is already
									active.
								</>
							)
						}
						isOpen={true}
						onClose={() => {
							setConflict(null);
						}}
					>
						{conflict.type === 'KEYS' ? (
							<>
								<p>
									You can't have two active shortcuts with the same keys. The keys you recorded for{' '}
									<span className="font-semibold text-gray-700">
										"{state.shortcuts[conflict.id]?.name}"
									</span>{' '}
									are already defined for{' '}
									<span className="font-semibold text-gray-700">
										"{state.shortcuts[conflict.conflictingKey]?.name}"
									</span>
									.
								</p>
								{/* <p>You can either <span className='font-semibold text-gray-700'>discard changes</span> or <span className='font-semibold text-gray-700'>disable "{state.shortcuts[conflict.conflictingKey]?.name}"</span></p> */}
							</>
						) : (
							<>
								<p>
									You can't have two active shortcuts with the same keys. You activated the{' '}
									<span className="font-semibold text-gray-700">
										"{state.shortcuts[conflict.id]?.name}"
									</span>
									, which as the same keys as
									<span className="font-semibold text-gray-700">
										"{state.shortcuts[conflict.conflictingKey]?.name}"
									</span>
									.
								</p>

								{state.shortcuts[conflict.conflictingKey]?.isDesactivatable === false ? (
									<>
										<p>
											As the shortcut{' '}
											<span className="font-semibold text-gray-700">
												"{state.shortcuts[conflict.conflictingKey]?.name}"
											</span>{' '}
											can't be disabled, you need{' '}
											<span className="font-semibold text-gray-700">Discard changes</span>.
										</p>

										<p>
											If you want to activate this shortcut, you first need to change its keys and
											activate it after.
										</p>
									</>
								) : (
									<p>
										You can either{' '}
										<span className="font-semibold text-gray-700">discard changes</span> or{' '}
										<span className="font-semibold text-gray-700">
											disable "{state.shortcuts[conflict.conflictingKey]?.name}"
										</span>
									</p>
								)}
							</>
						)}
						<DialogFooter>
							<Button onClick={conflictDiscard} theme="secondary" className="mr-s ml-auto">
								Discard changes
							</Button>
							{state.shortcuts[conflict.conflictingKey]?.isDesactivatable === false ? null : (
								<Button onClick={conflictResolve}>Disable conflicting shortcut</Button>
							)}
						</DialogFooter>
					</Dialog>
					<div className="fixed flex items-center justify-center top-0 left-0 right-0 bottom-0 bg-black bg-opacity-30">
						<div className="bg-gray-50 p-2 max-w-6xl bg-white shadow-md space-y-4"></div>
					</div>
				</>
			) : null}
		</>
	);
};
