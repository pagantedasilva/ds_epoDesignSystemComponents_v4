import React, { useEffect } from 'react';
import { SessionTab } from '../SessionTab/SessionTab';
import { Input, DropdownButton } from '../../../../../Components';
import { useStyletron } from 'baseui';
import { focusRingInset } from '../../../../../Themes/base/focusRing';
import { DropdownMenu } from '../../../../Dropdown-button/PopoverNew/DropdownMenu';
import { Button } from '../../../../Button';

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
	setTabEditing: (e: any) => void;
	handleClick: (e: React.MouseEvent) => void;
	handleInput: any;
	handleInputBlur: any;
	handleNameChange: any;
	inputRef: any;
	labelRef: any;
	tabRef: any;
	truncateText: boolean;
	size: string;
	phantom?: boolean;
	showOptions?: boolean;
	callToClose: any;
	tabIndex: string | number;
	closeContextMenu?: any;
	className?: string;
	controlsOnDisabledTabs: boolean;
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
	setTabEditing,
	handleClick,
	handleInput,
	handleInputBlur,
	handleNameChange,
	inputRef,
	labelRef,
	tabRef,
	truncateText,
	size,
	phantom,
	showOptions = true,
	callToClose,
	tabIndex,
	closeContextMenu,
	className,
	controlsOnDisabledTabs,
}) => {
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
			phantom={phantom}
			className={className}
		>
			<div
				className={css({
					fontFamily: 'var(--epods--font-base-semibold)',
					fontSize: size === 'default' ? 'var(--epods--font-size-c5)' : 'var(--epods--font-size-c6)',
					lineHeight: 'var(--epods--line-height-c6)',
					width: 'inherit',
					cursor: 'inherit',
					div: {
						paddingRight: 0,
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
						clearTooltipPlacement={tabIndex === 'last' ? 'left' : 'right'}
						overrides={{
							ClearIcon: {
								style: {
									display: 'flex',
									cursor: 'pointer',
								},
							},
						}}
						className={css({ maxWidth: '150px' })}
					/>
				) : (
					<span
						ref={labelRef}
						className={css({
							display: 'block',
							userSelect: 'none',
							overflow: 'hidden',
							textOverflow: truncateText ? 'ellipsis' : undefined,
							maxWidth: truncateText ? '150px' : undefined,
							width: 'auto',
						})}
						data-testid={`${testId}-input-label`}
					>
						{name}
					</span>
				)}
			</div>

			{!dropdownOptions?.length && !isTabEditing ? (
				<></>
			) : (
				<div
					className={css({
						display:
							((isActive && !isTabEditing) || (isDisabled && controlsOnDisabledTabs)) && showOptions
								? 'flex'
								: 'none',
						marginLeft: '4px',
					})}
					onClick={e => e.stopPropagation()}
				>
					<DropdownMenu
						items={dropdownOptions}
						buttonComponent={
							<Button
								iconBefore="more_vert"
								size="compact"
								aria-label="Tab options"
								theme="tertiary-phantom"
								className={css({
									aspectRatio: '1 / 1 !important',
									minWidth: 'unset !important',
									overflow: 'hidden',
									width: '18px !important',
									':focus': focusRingInset,
								})}
							/>
						}
						onClick={(selectedItem: any) => {
							console.log('Click NEW', selectedItem);
							if (selectedItem?.item.actionId === 'rename') {
								setTabEditing(true);
							} else {
								onDropdownAction(selectedItem, id);
							}
						}}
					/>

					{/* <DropdownButton
						tabIndex={0}
						disabled={false}
						icon="more_vert"
						aria-label="tab options"
						iconChevron={false}
						theme="minimal"
						styleListContainer={{
							textAlign: 'left',
							width: '300px',
							maxHeight: '780px',
							overflowY: 'auto',
							scrollbarWidth: undefined,
							scrollbarColor: undefined,
						}}
						size="compact"
						ignoreBoundary={true}
						popoverProps={{ returnFocus: false }}
						onItemSelect={(selectedItem: any) => {
							if (selectedItem?.item?.actionId === 'rename') {
								setTabEditing(true);
							} else {
								onDropdownAction(selectedItem, id);
							}
						}}
						items={dropdownOptions}
						popoverMountNode={popoverRef}
						buttonClassName={css({
							aspectRatio: '1 / 1 !important',
							minWidth: 'unset !important',
							overflow: 'hidden',
							width: '18px !important',
							':focus': focusRingInset,
						})}
						callToClose={callToClose}
						onOpenCallback={() => {
							closeContextMenu();
						}}
					/> */}
				</div>
			)}
		</SessionTab>
	);
};

export default TabMenuButton;
