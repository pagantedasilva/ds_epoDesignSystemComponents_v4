import type { StyleObject } from 'styletron-react';
import { styled } from 'baseui';
import { FRAME_HEIGHT_COMPACT, FRAME_HEIGHT_DEFAULT, FRAME_HEIGHT_MINI } from './constants';
import { focusRingInset } from '../../Themes/base/focusRing';


// ScrollableTabFrame styles
export const navButtonStyles = {
  flex: '0 0 auto',
  display: 'flex',
  alignItems: 'center',
  pointerEvents: 'all',
};
export const rootScrollableStyles = (size: any): StyleObject => {
  const componentHeight = () => {
    switch (size) {
      case 'mini':
        return FRAME_HEIGHT_MINI;
      case 'compact':
        return FRAME_HEIGHT_COMPACT;
      default:
        return FRAME_HEIGHT_DEFAULT;
    }
  };

  return {
    display: 'flex',
    height: `${componentHeight()}px`,
    pointerEvents: 'none',
    maxWidth: 'max-content',
  };
};
export const navButtonContainerStyles: StyleObject = {
  display: 'flex',
  height: '100%',
  maxWidth: '100%',
  overflow: 'hidden',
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
export const uListStyles = (currentEditingTab: any, phantom: any): StyleObject => {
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
    borderTop: `2px solid var(--epods--color-bg${!phantom && '-secondary'})`,
    borderBottom: `2px solid var(--epods--color-bg${!phantom && '-secondary'})`,
    borderLeft: `1px solid var(--epods--color-bg${!phantom && '-secondary'})`,
    borderRight: `1px solid var(--epods--color-bg${!phantom && '-secondary'})`,
  };
};
export const listItemStyles = (isDisabled: any): StyleObject => {
  return {
    color: isDisabled ? 'var(--epods--color-text-tab-disabled)' : 'var(--epods--color-grey-950)',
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
export const labelStyles = (truncateText: any): StyleObject => ({
  display: 'block',
  userSelect: 'none',
  overflow: 'hidden',
  textOverflow: truncateText ? 'ellipsis' : undefined,
  maxWidth: truncateText ? '150px' : undefined,
  width: 'auto',
});
export const inputContainerStyles = (size: any): StyleObject => ({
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
  isDisabled: boolean,
  controlsOnDisabledTabs: boolean,
  showOptions: boolean
): StyleObject => ({
  display:
    ((isActive && !isTabEditing) || (isDisabled && controlsOnDisabledTabs)) && showOptions ? 'flex' : 'none',
  marginLeft: '4px',
});
export const dropdownButtonStyles: StyleObject = {
  aspectRatio: '1 / 1 !important',
  minWidth: 'unset !important',
  overflow: 'hidden',
  width: '18px !important',
  ':focus': focusRingInset,
};
export const inputFieldStyles = (truncateText: any): StyleObject => ({
  maxWidth: truncateText ? '150px' : undefined,
});


// SessionTab styles
interface SessionTabStylesParams {
  isActive: boolean;
  isDisabled: boolean;
  isDragging: boolean;
  isDragOverlay: boolean;
  phantom: any;
  theme: any;
  isTabEditing: any;
}

export const sessionTabStyles = ({
  isActive,
  isDisabled,
  isDragging,
  isDragOverlay,
  phantom,
  theme,
  isTabEditing: edit,
}: SessionTabStylesParams): StyleObject => {
  const handleCursor = (() => {
    if (isDisabled) {
      return 'not-allowed';
    } else if (!edit && !isDragging) {
      return 'grab';
    } else if (!edit && isDragging) {
      return 'grabbing';
    }
    return 'default';
  });
  return ({
    opacity: isDragging && !isDragOverlay ? 0 : undefined,
    boxShadow: isDragOverlay ? 'inset 0px 0px 0px 2px var(--ck-color-focus-border) !important' : undefined,
    backgroundColor: isActive && !phantom ? 'var(--epods--color-bg-toggle-active)' : 'var(--epods--color-bg)',
    color: isActive
      ? 'var(--epods--color-text-primary-action)'
      : isDisabled
        ? 'var(--epods--color-text-tab-disabled) !important'
        : 'var(--epods--color-text-secondary)',
    cursor: handleCursor(),
    display: 'flex',
    alignItems: 'center',
    flexDirection: 'row',
    minWidth: '0',
    position: 'relative',
    borderTop: isActive && !phantom ? '2px solid var(--epods--color-bg-primary)' : '2px solid transparent',
    borderRight: phantom ? 'none' : '1px solid var(--epods--color-bg-secondary)',
    borderLeft: phantom ? 'none' : '1px solid var(--epods--color-bg-secondary)',
    width: 'auto',
    ':hover': {
      backgroundColor: isDisabled
        ? 'var(--epods--color-bg)'
        : !phantom
          ? 'var(--epods--color-bg-secondary)'
          : 'transparent',
      color: !phantom ? 'var(--epods--color-text-secondary)' : 'var(--epods--color-bluegrey-900)',
    },
    paddingLeft: theme.sizing.scale300,
    paddingRight: theme.sizing.scale300,
    zIndex: edit ? '1' : undefined,
    ':after': {
      content: '""',
      display: 'block',
      maxHeight: '25px',
      height: '2px',
      minWidth: '20px',
      maxWidth: 'calc(100% - 30px)',
      width: '100%',
      position: 'absolute',
      backgroundColor: phantom && isActive ? 'var(--epods--color-bg-primary)' : '',
      left: '50%',
      transform: 'translate(-50%, 50%)',
      bottom: '1px',
    },
  })
};
