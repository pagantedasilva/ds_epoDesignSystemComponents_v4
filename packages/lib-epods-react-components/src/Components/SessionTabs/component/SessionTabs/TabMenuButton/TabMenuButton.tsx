import React, { useState, useRef, useEffect } from 'react';
import { SessionTab } from '../SessionTab/SessionTab';
import { Input, DropdownButton } from '../../../../../Components';
import { useStyletron } from 'baseui';
import { focusRingInset } from '../../../../../Themes/base/focusRing';

export interface TabMenuButtonProps {
	name: string;
	isActive: boolean;
	isDisabled: boolean;
	isDragging: boolean;
	dropdownOptions: any[];
	onDropdownAction: (item: any, id: string) => void;
	popoverRef: any;
	id: string;
	isTabEditing: boolean;
	handleClick: (e: React.MouseEvent) => void;
	handleInput: any;
	handleInputBlur: any;
	handleNameChange: any;
	inputRef: any;
	labelRef: any;
	tabRef: any;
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
	isTabEditing,
	handleClick,
	handleInput,
	handleInputBlur,
	handleNameChange,
	inputRef,
	labelRef,
	tabRef,
}) => {
	const [isMenuShown, setIsMenuShown] = useState(false);

	const [css, theme] = useStyletron();

	useEffect(() => {
		if (isTabEditing && inputRef.current) {
			inputRef.current.focus({ preventScroll: true });
		}
	}, [isTabEditing]);

	return (
		<SessionTab
			isActive={isActive}
			isDisabled={isDisabled}
			isDragging={isDragging}
			onClick={handleClick}
			ref={tabRef}
			edit={isTabEditing}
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
					marginLeft: isTabEditing ? theme.sizing.scale200 : 'var(--epods--space-inset-m)',
					marginRight: isTabEditing ? theme.sizing.scale300 : 0,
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
				{isTabEditing ? (
					<Input
						value={name}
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
						{name}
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
					{!isTabEditing && (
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
								buttonClassName={css({
									aspectRatio: '1 / 1 !important',
									minWidth: 'unset !important',
									overflow: 'hidden',
									width: 'auto !important',
									':focus': focusRingInset,
								})}
							/>
						</div>
					)}
				</div>
			)}
		</SessionTab>
	);
};

export default TabMenuButton;
