import { StyleObject } from 'styletron-react';
import { borderColor, marginSize } from '../../Utilities/utils/Theming';

export const SLIDER_WIDTH = 7;

type StyleConfig = {
  isRightOriented: boolean;
  isExpanded: boolean;
  isPinned: boolean;
  isSlidingInProgress: boolean;
};

type AsideStyles = {
  CONTAINER: StyleObject;
  PLACEHOLDER: StyleObject;
  SLIDER: StyleObject;
  CLOSE: StyleObject;
  RIGHT_ACTION_CONTAINER: StyleObject;
  SIZES_ACTION: StyleObject;
  OVERLAY: StyleObject;
  CONTENT_WRAPPER: StyleObject;
  HEADER: StyleObject;
  DRAG_CAPTURE: StyleObject;
};

export const getStyles = (config: StyleConfig): AsideStyles => {
  const { isRightOriented, isExpanded, isPinned, isSlidingInProgress } = config;

  return {
    CONTAINER: {
      display: 'flex',
      height: '100%',
      position: 'relative',
      flexDirection: isRightOriented ? 'row-reverse' : 'row',
    },
    PLACEHOLDER: {
      display: 'flex',
      flexDirection: 'column',
      backgroundColor: 'var(--epods--color-bg)',
      position: 'relative',
      ...borderColor('var(--epods--color-border-light)'),
      borderStyle: 'solid',
      borderWidth: '1px',
      height: '100%',
    },
    SLIDER: {
      backgroundColor: '#ccc',
      width: `${SLIDER_WIDTH}px`,
      height: '100%',
      position: 'relative',
      cursor: isSlidingInProgress ? 'context-menu' : 'default',
      boxShadow:
        isExpanded && !isPinned
          ? isRightOriented
            ? 'var(--epods--box-shadow-forth-left)'
            : 'var(--epods--box-shadow-forth-right)'
          : 'none',
      order: isRightOriented ? 0 : 1,
      ':hover': {
        cursor: 'ew-resize',
        backgroundColor: 'var(--epods--color-bluegrey-200)',
      },
      ':focus-visible': {
        outline: '2px solid var(--epods--color-border-focus)',
        outlineOffset: '2px',
        boxShadow: 'none',
      },
    },
    CLOSE: marginSize(
      'var(--epods--space-inset-xs)',
      'var(--epods--space-inset-xs)',
      'var(--epods--space-inset-xs)',
      'auto'
    ) as StyleObject,
    RIGHT_ACTION_CONTAINER: {
      display: 'flex',
      alignItems: 'center',
    },
    SIZES_ACTION: {
      paddingLeft: 'var(--epods--space-inset-s)',
      paddingRight: 'var(--epods--space-inset-s)',
    },
    OVERLAY: {
      backgroundColor: 'var(--epods--color-bg)',
      display: 'flex',
      position: 'absolute',
      top: 0,
      bottom: 0,
      overflow: 'visible',
      ...borderColor('var(--epods--color-border-light)'),
      borderStyle: 'solid',
      borderWidth: '1px',
      [isRightOriented ? 'right' : 'left']: 0,
    },
    CONTENT_WRAPPER: {
      width: `calc(100% - ${SLIDER_WIDTH}px)`,
      order: isRightOriented ? 1 : 0,
    },
    HEADER: {
      display: 'flex',
      padding: 'var(--epods--space-inset-s)',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    DRAG_CAPTURE: {
      position: 'absolute',
      top: 0,
      height: '100%',
      backgroundColor: 'transparent',
    },
  };
};

export const getDragCapturePosition = (isRightOriented: boolean, widthValue: number): StyleObject => ({
  [isRightOriented ? 'right' : 'left']: `${widthValue + SLIDER_WIDTH}px`,
});
