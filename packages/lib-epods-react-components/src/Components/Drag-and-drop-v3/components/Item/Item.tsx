import React, { useEffect } from 'react';
import classNames from 'classnames';
import { DraggableSyntheticListeners } from '@dnd-kit/core';
import { Transform } from '@dnd-kit/utilities';

import { useStyletron } from 'styletron-react';
import { styled } from 'styletron-react';

import { Button } from '../../../Button';
import { Checkbox } from '../../../Checkbox';
import { DragIndicator } from '../../../../Icons/DragIndicator';
import { ContentCopy } from '../../../../Icons/ContentCopy';
import { Close } from '../../../../Icons/Close';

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
      ref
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
          className={css({
            display: 'flex',
            boxSizing: 'border-box',
            transform:
              'translate3d(var(--translate-x, 0), var(--translate-y, 0), 0) scaleX(var(--scale-x, 1)) scaleY(var(--scale-y, 1))',
            transformOrigin: '0 0',
            touchAction: 'manipulation',
            ...(fadeIn && {
              animationName: {
                '0%': { opacity: 0 },
                '100%': { opacity: 1 },
              },
              animationDuration: '500ms',
              animationTimingFunction: 'ease',
            }),
            ...(dragOverlay && {
              '--scale': 1.05,
              '--box-shadow':
                '0 0 0 calc(1px / var(--scale-x, 1)) rgba(63, 63, 68, 0.05), 0 1px calc(3px / var(--scale-x, 1)) 0 rgba(34, 33, 81, 0.15)',
              '--box-shadow-picked-up':
                '0 0 0 calc(1px / var(--scale-x, 1)) rgba(63, 63, 68, 0.05), -1px 0 15px 0 rgba(34, 33, 81, 0.01), 0px 15px 15px 0 rgba(34, 33, 81, 0.25)',
              zIndex: 999,
            }),
          })}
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
            className={css({
              position: 'relative',
              display: 'flex',
              flexGrow: 1,
              alignItems: 'center',
              backgroundColor: 'white',
              outline: 'none',
              boxSizing: 'border-box',
              transformOrigin: '50% 50%',
              padding: '8px',
              gap: '8px',
              cursor: 'grab',
              justifyContent: 'space-between',
              WebkitTapHighlightColor: 'transparent',
              whiteSpace: 'nowrap',
              transform: 'scale(var(--scale, 1))',
              transition: 'box-shadow 200ms cubic-bezier(0.18, 0.67, 0.6, 1.22)',
              ...(dragging && {
                opacity: 'var(--dragging-opacity, 0.5)',
                zIndex: 0,
                ':focus': {
                  boxShadow: 'var(--box-shadow)',
                },
              }),
              ...(dragOverlay && {
                cursor: 'inherit',
                animationName: {
                  '0%': {
                    transform: 'scale(var(--scale))',
                    boxShadow: 'var(--box-shadow-picked-up)',
                  },
                  '100%': {
                    transform: 'scale(var(--scale))',
                    boxShadow: 'var(--box-shadow-picked-up)',
                  },
                },
                animationDuration: '200ms',
                animationTimingFunction: 'cubic-bezier(0.18, 0.67, 0.6, 1.22)',
                opacity: 1,
              }),
              ...(disabled && {
                color: '#999',
                backgroundColor: '#f1f1f1',
                cursor: 'not-allowed',
                ':focus': {
                  boxShadow: '0 0px 4px 1px rgba(0, 0, 0, 0.1), var(--box-shadow)',
                },
              }),
            })}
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
              {selectable && <Checkbox checked={isSelected} onChange={(event) => handleSelection(event, value)} />}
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
                  onClick={(event) => handleCopy(event, value)}
                  theme="minimal"
                  startEnhancer={<ContentCopy size="small" />}
                ></Button>
              )}
              {isDeletable && (
                <Button
                  onClick={(event) => handleDelete(event, value)}
                  theme="minimal"
                  startEnhancer={<Close size="small" />}
                ></Button>
              )}
            </div>
          </div>
        </li>
      );
    }
  )
);
