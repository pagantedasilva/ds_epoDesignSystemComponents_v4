import React, { useEffect } from 'react';
import classNames from 'classnames';
import { DraggableSyntheticListeners } from '@dnd-kit/core';
import { Transform } from '@dnd-kit/utilities';

import { Button } from '../../../Button';
import { useStyletron } from 'styletron-react';
import { Checkbox } from '../../../Checkbox';
import { DragIndicator } from '../../../../Icons/DragIndicator';
import { ContentCopy } from '../../../../Icons/ContentCopy';
import { Close } from '../../../../Icons/Close';

import './Item.module.scss';

export interface Props {
	dragOverlay?: boolean;
	disabled?: boolean;
	dragging?: boolean;
	handleProps?: any;
	index?: number;
	fadeIn?: boolean;
	transform?: Transform | null;
	listeners?: DraggableSyntheticListeners;
	sorting?: boolean;
	style?: React.CSSProperties;
	transition?: string | null;
	wrapperStyle?: React.CSSProperties;
	value: string;
	selectable?: boolean;
	isSelected?: boolean;
	handleSelection(event: any, id: string): void;
	isCopiable?: boolean;
	handleCopy(event: any, id: string): void;
	isDeletable?: boolean;
	handleDelete(event: any, id: string): void;
	children: any;
	restUserObjectProperties?: any;
	renderItem?(args: {
		dragOverlay: boolean;
		dragging: boolean;
		sorting: boolean;
		index: number | undefined;
		fadeIn: boolean;
		listeners: DraggableSyntheticListeners;
		ref: React.Ref<HTMLElement>;
		style: React.CSSProperties | undefined;
		transform: Props['transform'];
		transition: Props['transition'];
		value: Props['value'];
	}): React.ReactElement;
}

export const Item = React.memo(
	React.forwardRef<HTMLLIElement, Props>(
		(
			{
				dragOverlay,
				dragging,
				disabled,
				fadeIn,
				handleProps,
				index,
				listeners,
				handleSelection,
				children,
				renderItem,
				sorting,
				style,
				transition,
				transform,
				value,
				selectable = false,
				isSelected,
				isCopiable = false,
				handleCopy,
				isDeletable = false,
				handleDelete,
				wrapperStyle,
				...customProps
			},
			ref,
		) => {
			const [css] = useStyletron();

			useEffect(() => {
				if (!dragOverlay) {
					return;
				}

				document.body.style.cursor = 'grabbing';

				return () => {
					document.body.style.cursor = '';
				};
			}, [dragOverlay]);

			return renderItem ? (
				renderItem({
					dragOverlay: Boolean(dragOverlay),
					dragging: Boolean(dragging),
					sorting: Boolean(sorting),
					index,
					fadeIn: Boolean(fadeIn),
					listeners,
					ref,
					style,
					transform,
					transition,
					value,
				})
			) : (
				<li
					className={classNames(
						'Wrapper',
						fadeIn && 'fadeIn',
						sorting && 'sorting',
						dragOverlay && 'dragOverlay',
					)}
					style={
						{
							...wrapperStyle,
							transition: [transition, wrapperStyle?.transition].filter(Boolean).join(', '),
							'--translate-x': transform ? `${Math.round(transform.x)}px` : undefined,
							'--translate-y': transform ? `${Math.round(transform.y)}px` : undefined,
							'--scale-x': transform?.scaleX ? `${transform.scaleX}` : undefined,
							'--scale-y': transform?.scaleY ? `${transform.scaleY}` : undefined,
							'--index': index,
						} as React.CSSProperties
					}
					ref={ref}
				>
					<div
						className={classNames(
							'Item',
							dragging && 'dragging',
							dragOverlay && 'dragOverlay',
							disabled && 'disabled',
						)}
						style={style}
						{...listeners}
						{...customProps}
					>
						{/* first block: handler and checkbox */}
						<div
							className={css({
								display: 'flex',
								gap: 'var(--epods--space-inset-s)',
								alignItems: 'center',
							})}
						>
							<DragIndicator />
							{selectable && (
								<Checkbox checked={isSelected} onChange={event => handleSelection(event, value)} />
							)}
						</div>

						{/* second block: cloned children element */}
						{children &&
							React.cloneElement(children, {
								itemId: value,
								...customProps,
							})}

						{/* third block: copy and delete buttons */}
						<div
							className={css({
								display: 'flex',
								gap: 'var(--epods--space-inset-s)',
							})}
						>
							{isCopiable && (
								<Button
									onClick={event => handleCopy(event, value)}
									theme="minimal"
									startEnhancer={<ContentCopy />}
								></Button>
							)}
							{isDeletable && (
								<Button
									onClick={event => handleDelete(event, value)}
									theme="minimal"
									startEnhancer={<Close />}
								></Button>
							)}
						</div>
					</div>
				</li>
			);
		},
	),
);
