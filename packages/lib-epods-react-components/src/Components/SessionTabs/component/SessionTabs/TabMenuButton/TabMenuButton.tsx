import React, { useState, useRef, useEffect } from 'react';
import { observer } from 'mobx-react';
import { SessionTab } from '../SessionTab/SessionTab';
import { Input, DropdownButton } from '../../../../../Components';
import { useStyletron } from 'baseui';

export interface TabMenuButtonProps {
	name: string;
	isActive: boolean;
	isDisabled: boolean;
	isDragging: boolean;
	dropdownOptions: any[];
	onDropdownAction: (item: any, id: string) => void;
	popoverRef: any;
	id: string;
	activeSessionId: string;
	isTabEditing: boolean;
	allowEdit: boolean;
	editName: (name: string, tabRef: any) => void;
	isReordering: boolean;
	onClick: (e: React.MouseEvent) => void;
}

const SESS_TITLE_MAX_LEN = 35;
const testId = 'session-tabs-menu';

const TabMenuButton: React.FC<TabMenuButtonProps> = ({
	name,
	isActive,
	isDisabled,
	isDragging,
	dropdownOptions,
	onDropdownAction,
	popoverRef,
	id,
	activeSessionId,
	isTabEditing,
	allowEdit,
	editName,
	isReordering,
	onClick,
}) => {
	const [edit, setEdit] = useState(false);
	const [tabName, setTabName] = useState(name);
	const [isMenuShown, setIsMenuShown] = useState(false);

	const inputRef = useRef<HTMLInputElement>(null);
	const labelRef = useRef<HTMLSpanElement>(null);
	const tabRef = useRef<HTMLDivElement>(null);

	const [css, theme] = useStyletron();

	const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setTabName(e.target.value);
	};

	const handleInputBlur = (e: React.FocusEvent<HTMLInputElement> | React.KeyboardEvent<HTMLInputElement>) => {
		const prevTarget = ((e as React.FocusEvent<HTMLInputElement>).relatedTarget as HTMLElement)?.parentNode
			?.previousSibling;
		if (prevTarget !== inputRef.current) {
			setEdit(false);
		}
		if (tabName === '') {
			setTabName(name);
		} else {
			editName(tabName, tabRef.current);
			setTabName(tabName);
		}
	};

	const handleInput = (e: React.KeyboardEvent<HTMLInputElement>) => {
		if (e.key === 'Enter') {
			handleInputBlur(e);
		}
	};

	const handleClick = (e: React.MouseEvent) => {
		if (isActive && !edit && e.target && (e.target === labelRef.current || e.target === tabRef.current)) {
			handleEdit();
		}
		onClick(e);
	};

	const handleEdit = () => {
		if (allowEdit) {
			setEdit(true);
		}
	};

	useEffect(() => {
		if (edit && inputRef.current) {
			inputRef.current.focus({ preventScroll: true });
		}
	}, [edit]);

	return (
		<SessionTab
			isActive={isActive}
			isDisabled={isDisabled}
			isDragging={isDragging}
			onClick={handleClick}
			ref={tabRef}
			edit={edit}
			onMouseEnter={e => setIsMenuShown(true)}
			onMouseLeave={e => {
				if (!isActive) setIsMenuShown(false);
			}}
		>
			<div
				className={css({
					fontFamily: 'var(--epods--font-base-bold)',
					fontSize: 'var(--epods--font-size-c6)',
					lineHeight: 'var(--epods--line-height-c6)',
					marginLeft: edit ? theme.sizing.scale200 : theme.sizing.scale400,
					marginRight: edit ? theme.sizing.scale300 : 0,
					width: 'inherit',
					cursor: 'inherit',
					color: isActive ? theme.colors.primary : undefined,
					div: {
						paddingRight: 0,
					},
					span: {
						width: 'auto',
					},
					'.label': {
						display: 'block',
						padding: `0 ${theme.sizing.scale200}`,
						userSelect: 'none',
					},
				})}
				data-testid={`${testId}-input-container`}
			>
				{edit ? (
					<Input
						value={tabName}
						size="mini"
						maxLength={SESS_TITLE_MAX_LEN}
						autoFocus={false}
						onChange={handleNameChange}
						clearable={true}
						inputRef={inputRef}
						onBlur={handleInputBlur}
						onKeyDown={handleInput}
						id={`${testId}-input-${id}`}
						overrides={{
							ClearIcon: {
								style: {
									display: 'flex',
									cursor: 'pointer',
								},
							},
						}}
					/>
				) : (
					<span ref={labelRef} className="label" data-testid={`${testId}-input-label`}>
						{tabName}
					</span>
				)}
			</div>

			{!dropdownOptions?.length ? (
				<span style={{ width: '14px', display: 'block' }} />
			) : (
				<div
					className={css({
						visibility: isMenuShown || isActive ? undefined : 'hidden',
					})}
				>
					{!edit && (
						<div onClick={e => e.stopPropagation()} style={{ textAlign: 'left' }}>
							<DropdownButton
								tabIndex={isDisabled ? -1 : 0}
								disabled={isDisabled}
								icon="more_vert"
								aria-label="tab options"
								iconChevron={false}
								theme="minimal"
								styleListContainer={{}}
								size="compact"
								ignoreBoundary={true}
								onItemSelect={(item: any) => onDropdownAction(item, id)}
								items={dropdownOptions}
								popoverMountNode={popoverRef}
							/>
						</div>
					)}
				</div>
			)}
		</SessionTab>
	);
};

export default observer(TabMenuButton);
