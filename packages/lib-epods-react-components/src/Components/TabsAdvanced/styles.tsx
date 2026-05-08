import type { StyleObject } from 'styletron-react';
import { FRAME_HEIGHT_COMPACT, FRAME_HEIGHT_DEFAULT, FRAME_HEIGHT_MINI } from './constants';
import { focusRingInset } from '../../Themes/base/focusRing';
import { TSize, TtabId } from './types';
import { Theme } from 'baseui';

export const rootScrollableStyles = (size: TSize, isDragging: boolean): StyleObject => {
  const componentHeight: Record<TSize, number> = {
    mini: FRAME_HEIGHT_MINI,
    compact: FRAME_HEIGHT_COMPACT,
    default: FRAME_HEIGHT_DEFAULT,
  };

  return {
    display: 'flex',
    height: `${componentHeight[size] || FRAME_HEIGHT_DEFAULT}px`,
    pointerEvents: 'none',
    maxWidth: 'max-content',
    outline: isDragging ? '1px dashed var(--epods--color-blue-a-700)' : 'none',
  };
};
export const navButtonContainerStyles: StyleObject = {
  display: 'flex',
  height: '100%',
  maxWidth: '100%',
  overflow: 'hidden',
  alignItems: 'center',
  backgroundColor: 'var(--epods--color-bg)',
  gap: '8px',
};
export const scrollableContainerStyles: StyleObject = {
  display: 'flex',
  height: '100%',
  overflowX: 'scroll',
  scrollbarWidth: 'none',
  '::-webkit-scrollbar': {
    display: 'none',
  },
};

// DndList styles
export const uListStyles = (currentEditingTab: TtabId | undefined, phantom: boolean | undefined): StyleObject => {
  const borderColor = `var(--epods--color-bg${!phantom && '-secondary'})`;
  return {
    overflow: currentEditingTab === undefined ? 'clip' : undefined,
    height: '100%',
    display: 'inline-block',
    listStyleType: 'none',
    listStylePosition: 'outside',
    margin: '0',
    padding: '0',
    whiteSpace: 'nowrap',
    pointerEvents: 'all',
    borderTop: `var(--epods--tab-advanced-border-width) solid ${borderColor}`,
    borderBottom: `var(--epods--tab-advanced-border-width) solid ${borderColor}`,
    borderLeft: `var(--epods--tab-advanced-border-width) solid ${borderColor}`,
    borderRight: `var(--epods--tab-advanced-border-width) solid ${borderColor}`,
  };
};
export const listItemStyles = (disabled: boolean | undefined): StyleObject => {
  return {
    color: disabled ? 'var(--epods--color-text-tab-disabled)' : 'var(--epods--color-grey-950)',
    listStyle: 'type: none',
    marginLeft: '0',
    textAlign: 'center',
    verticalAlign: 'bottom',
    fontSize: '100%',
    height: '100%',
    ':focus-visible': {
      outlineWidth: '0 !important',
      border: '2px solid var(--epods--color-bg-primary) !important',
    },
  };
};

// TabMenuButton styles
export const labelStyles = (
  truncateText: boolean | undefined,
  allowEdit?: boolean,
  isActive?: boolean,
  isDragOverlay?: boolean
): StyleObject => ({
  display: 'block',
  userSelect: 'none',
  overflow: 'hidden',
  textOverflow: truncateText ? 'ellipsis' : undefined,
  maxWidth: truncateText ? '150px' : undefined,
  width: 'auto',
  cursor: allowEdit && isActive && !isDragOverlay ? 'text' : 'inherit',
});

export const inputContainerStyles = (size: TSize): StyleObject => ({
  fontFamily: 'var(--epods--font-base-semibold)',
  fontSize: size === 'default' ? 'var(--epods--font-size-c5)' : 'var(--epods--font-size-c6)',
  lineHeight: 'var(--epods--line-height-c6)',
  width: 'inherit',
  cursor: 'inherit',
  div: {
    paddingRight: 0,
  },
});
export const dropdownButtonContainerStyles = (
  isActive: boolean,
  isTabEditing: boolean,
  isDisabled: boolean | undefined,
  controlsOnDisabledTabs: boolean | undefined,
  showOptions: boolean | undefined
): StyleObject => ({
  display: ((isActive && !isTabEditing) || (isDisabled && controlsOnDisabledTabs)) && showOptions ? 'flex' : 'none',
  marginLeft: '4px',
});
export const dropdownButtonStyles: StyleObject = {
  aspectRatio: '1 / 1 !important',
  minWidth: 'unset !important',
  overflow: 'hidden',
  width: '18px !important',
  ':focus': focusRingInset,
};
export const inputFieldStyles = (truncateText: boolean): StyleObject => ({
  maxWidth: truncateText ? '150px' : undefined,
});

interface TabItemStylesParams {
  isActive: boolean;
  disabled: boolean | undefined;
  isDragging: boolean;
  isDragOverlay: boolean;
  phantom?: boolean;
  theme: Theme;
  isTabEditing: boolean;
}

export const TabItemStyles = ({
  isActive,
  disabled,
  isDragging,
  isDragOverlay,
  phantom,
  isTabEditing,
}: TabItemStylesParams): StyleObject => {
  const handleCursor = () => {
    if (disabled) return isDragOverlay ? 'grabbing' : 'not-allowed';
    if (isDragOverlay) return 'grabbing';
    if (isActive) return 'grab';
    if (!isTabEditing && !isDragging) return 'pointer';
    return 'default';
  };
  return {
    opacity: isDragging && !isDragOverlay ? 0 : undefined,
    boxShadow: isDragOverlay ? 'inset 0px 0px 0px 2px var(--epods--color-border-focus) !important' : undefined,
    backgroundColor: isActive && !phantom ? 'var(--epods--color-bg-toggle-active)' : 'var(--epods--color-bg)',
    color: isActive
      ? 'var(--epods--color-text-primary-action)'
      : disabled
        ? 'var(--epods--color-text-tab-disabled) !important'
        : 'var(--epods--color-text-secondary)',
    cursor: handleCursor(),
    display: 'flex',
    alignItems: 'center',
    flexDirection: 'row',
    minWidth: '0',
    position: 'relative',
    borderTop:
      isActive && !phantom
        ? 'var(--epods--tab-advanced-selected-clue-height) solid var(--epods--color-bg-primary)'
        : 'var(--epods--tab-advanced-selected-clue-height) solid transparent',
    borderRight: phantom ? 'none' : 'var(--epods--tab-advanced-separator-width) solid var(--epods--color-bg-secondary)',
    borderLeft: phantom ? 'none' : 'var(--epods--tab-advanced-separator-width) solid var(--epods--color-bg-secondary)',
    width: 'auto',
    ':hover': {
      backgroundColor: disabled
        ? 'var(--epods--color-bg)'
        : !phantom
          ? 'var(--epods--color-bg-secondary)'
          : 'transparent',
      color: !phantom ? 'var(--epods--color-text-secondary)' : 'var(--epods--color-bluegrey-900)',
    },
    paddingLeft: 'var(--epods--space-inset-s)',
    paddingRight: 'var(--epods--space-inset-s)',
    zIndex: isTabEditing ? '1' : undefined,
    ':after': {
      content: '""',
      display: 'block',
      maxHeight: '25px',
      height: '2px',
      minWidth: '20px',
      maxWidth: 'calc(100% - 30px)',
      width: '100%',
      position: 'absolute',
      backgroundColor: phantom && isActive ? 'var(--epods--color-bg-primary)' : undefined,
      left: '50%',
      transform: 'translate(-50%, 50%)',
      bottom: '1px',
    },
  };
};
