import { StyleObject } from 'styletron-react';
import { KIND } from '.';
import { borderColor, borderRadius, borderStyle, borderWidth, paddingSize } from '../../Utilities/utils/Theming';
import { IDummyProps, TSize } from './types';

const ModalSizes: { [key: string]: string } = {
  large: 'var(--epods--dialog-large-size)',
  default: 'var(--epods--dialog-default-size)',
  compact: 'var(--epods--dialog-compact-size)',
  mini: 'var(--epods--dialog-mini-size)',
};

const ModalHeadingTextSizes: { [key: string]: string } = {
  large: 'var(--epods--dialog-heading-large-font-size)',
  default: 'var(--epods--dialog-heading-default-font-size)',
  compact: 'var(--epods--dialog-heading-compact-font-size)',
  mini: 'var(--epods--dialog-heading-mini-font-size)',
};

const ModalHeadingLineHeightSizes: { [key: string]: string } = {
  large: 'var(--epods--dialog-heading-large-line-height)',
  default: 'var(--epods--dialog-heading-default-line-height)',
  compact: 'var(--epods--dialog-heading-compact-line-height)',
  mini: 'var(--epods--dialog-heading-mini-line-height)',
};

const ModalHeadingIconSizes: { [key: string]: string } = {
  large: 'var(--epods--dialog-header-large-icon-size)',
  default: 'var(--epods--dialog-header-default-icon-size)',
  compact: 'var(--epods--dialog-header-compact-icon-size)',
  mini: 'var(--epods--dialog-header-mini-icon-size)',
};

const ModalTextSizes: { [key: string]: string } = {
  large: 'var(--epods--dialog-large-font-size)',
  default: 'var(--epods--dialog-default-font-size)',
  compact: 'var(--epods--dialog-compact-font-size)',
  mini: 'var(--epods--dialog-mini-font-size)',
};

const ModalLineHeightSizes: { [key: string]: string } = {
  large: 'var(--epods--dialog-large-line-height)',
  default: 'var(--epods--dialog-default-line-height)',
  compact: 'var(--epods--dialog-compact-line-height)',
  mini: 'var(--epods--dialog-mini-line-height)',
};

const PaddingSizes: { [key: string]: { top: string; right: string; bottom: string; left: string } } = {
  large: {
    top: 'var(--epods--dialog-large-top-padding)',
    right: 'var(--epods--dialog-large-right-padding)',
    bottom: 'var(--epods--dialog-large-bottom-padding)',
    left: 'var(--epods--dialog-large-left-padding)',
  },
  default: {
    top: 'var(--epods--dialog-default-top-padding)',
    right: 'var(--epods--dialog-default-right-padding)',
    bottom: 'var(--epods--dialog-default-bottom-padding)',
    left: 'var(--epods--dialog-default-left-padding)',
  },
  compact: {
    top: 'var(--epods--dialog-compact-top-padding)',
    right: 'var(--epods--dialog-compact-right-padding)',
    bottom: 'var(--epods--dialog-compact-bottom-padding)',
    left: 'var(--epods--dialog-compact-left-padding)',
  },
  mini: {
    top: 'var(--epods--dialog-mini-top-padding)',
    right: 'var(--epods--dialog-mini-right-padding)',
    bottom: 'var(--epods--dialog-mini-bottom-padding)',
    left: 'var(--epods--dialog-mini-left-padding)',
  },
};

const CloseSizes: { [key: string]: { top: string; right: string } } = {
  large: {
    top: 'var(--epods--dialog-large-close-top)',
    right: 'var(--epods--dialog-large-close-right)',
  },
  default: {
    top: 'var(--epods--dialog-default-close-top)',
    right: 'var(--epods--dialog-default-close-right)',
  },
  compact: {
    top: 'var(--epods--dialog-compact-close-top)',
    right: 'var(--epods--dialog-compact-close-right)',
  },
  mini: {
    top: 'var(--epods--dialog-mini-close-top)',
    right: 'var(--epods--dialog-mini-close-right)',
  },
};

const setPresetDialogSize = (size: TSize) => {
  return ['default', 'compact', 'mini', 'large'].includes(size);
};

export const dialogRootStyles = (props: IDummyProps): StyleObject => {
  const { size = 'default' } = props;
  const fontSize = setPresetDialogSize(size) ? ModalTextSizes[size] : ModalTextSizes['default'];
  const lineHeight = setPresetDialogSize(size) ? ModalLineHeightSizes[size] : ModalTextSizes['default'];
  return {
    color: 'var(--epods--color-text-primary)',
    fontSize,
    lineHeight,
    fontFamily: 'var(--epods--font-base)',
    zIndex: 'var(--epods--zindex-dialog)',
    pointerEvents: props.isModal === false ? 'none' : 'auto',
  };
};

export const dialogDialogStyles = (props: IDummyProps): StyleObject => {
  const { size = 'default', layout } = props;
  let width = undefined;
  if (layout != 'auto') {
    width = layout != 'full' ? (setPresetDialogSize(size) ? ModalSizes[size] : size) : ('100%' as any);
  }

  const topPadding = setPresetDialogSize(size) ? PaddingSizes[size].top : PaddingSizes['default'].top;
  const rightPadding = setPresetDialogSize(size) ? PaddingSizes[size].right : PaddingSizes['default'].right;
  const bottomPadding = setPresetDialogSize(size) ? PaddingSizes[size].bottom : PaddingSizes['default'].bottom;
  const leftPadding = setPresetDialogSize(size) ? PaddingSizes[size].left : PaddingSizes['default'].left;

  return {
    boxShadow: 'var(--epods--dialog-box-shadow)',
    zIndex: 'var(--epods--zindex-dialog)',
    ...paddingSize(topPadding, rightPadding, bottomPadding, leftPadding),
    ...dialogDialogColor(props.kind),
    width,
  } as StyleObject;
};

// TODO change background color to var(--epods--color-grey-950) with color opacity (needed alignment with UX team)
export const dialogBackdropStyles = (isModal: boolean): StyleObject => {
  const backgroundColor = isModal === false ? 'transparent' : 'rgba(69, 90, 100, 0.15)';
  return {
    backgroundColor,
    zIndex: 'var(--epods--zindex-modal-backdrop)',
    pointerEvents: isModal === false ? 'none' : 'auto',
  };
};

export const dialogHeaderTextStyles = (props: IDummyProps): StyleObject => {
  const { size = 'default' } = props;
  const fontSize = setPresetDialogSize(size) ? ModalHeadingTextSizes[size] : ModalHeadingTextSizes['default'];
  const lineHeight = setPresetDialogSize(size) ? ModalHeadingLineHeightSizes[size] : ModalHeadingTextSizes['default'];
  const withEllipsis = props.headerEllipsis
    ? {
        textOverflow: 'ellipsis',
        width: '100%',
        overflow: 'hidden',
        wordBreak: 'break-all',
        whiteSpace: 'pre',
      }
    : {};
  return {
    fontSize,
    lineHeight,
    fontFamily: 'var(--epods--font-base-semibold)',
    flexGrow: 1,
    color: 'var(--epods--color-text-primary)',
    ...withEllipsis,
  } as StyleObject;
};

export const dialogHeaderIconStyles = (size: TSize = 'default'): StyleObject => {
  const height = setPresetDialogSize(size) ? ModalHeadingIconSizes[size] : ModalHeadingIconSizes['default'];

  return {
    display: 'flex',
    alignItems: 'center',
    marginRight: 'var(--epods--dialog-header-icon-margin)',
    height,
  };
};

export const dialogCloseIconStyle = (size: TSize = 'default'): StyleObject => {
  const topPadding = setPresetDialogSize(size) ? CloseSizes[size].top : CloseSizes['default'].top;
  const rightPadding = setPresetDialogSize(size) ? CloseSizes[size].right : CloseSizes['default'].right;

  return {
    cursor: 'pointer',
    position: 'absolute',
    paddingRight: 'var(--epods--dialog--close-button-padding)',
    paddingLeft: 'var(--epods--dialog--close-button-padding)',
    paddingTop: 'var(--epods--dialog--close-button-padding)',
    paddingBottom: 'var(--epods--dialog--close-button-padding)',
    top: topPadding,
    right: rightPadding,
  };
};

const dialogDialogColor = (kind?: KIND) => {
  const borderSetup = {
    ...borderRadius('var(--epods--border-radius)'),
    ...borderStyle('solid'),
    ...borderWidth('var(--epods--dialog-border-width)'),
  };
  const commonSetup = {
    color: 'var(--epods--color-text-primary)',
    fontFamily: 'var(--epods--font-base)',
  };
  if (kind === 'positive' || kind === 'success') {
    return {
      backgroundColor: 'var(--epods--color-signal-success-bg)',
      '--epods--color-bg': 'var(--epods--color-signal-success-bg)',
      ...borderSetup,
      ...borderColor('var(--epods--color-signal-success-border)'),
      ...commonSetup,
    };
  } else if (kind === 'warning') {
    return {
      backgroundColor: 'var(--epods--color-signal-warning-bg)',
      '--epods--color-bg': 'var(--epods--color-signal-warning-bg)',
      ...borderSetup,
      ...borderColor('var(--epods--color-signal-warning-border)'),
      ...commonSetup,
    };
  } else if (kind === 'negative' || kind === 'error') {
    return {
      backgroundColor: 'var(--epods--color-signal-error-bg)',
      '--epods--color-bg': 'var(--epods--color-signal-error-bg)',
      ...borderSetup,
      ...borderColor('var(--epods--color-signal-error-border)'),
      ...commonSetup,
    };
  } else if (kind === 'info') {
    return {
      backgroundColor: 'var(--epods--color-signal-info-bg)',
      '--epods--color-bg': 'var(--epods--color-signal-info-bg)',
      ...borderSetup,
      ...borderColor('var(--epods--color-signal-info-border)'),
      ...commonSetup,
    };
  } else {
    return {
      backgroundColor: 'var(--epods--color-bg-fifth-elevation)',
      '--epods--color-bg': 'var(--epods--color-bg-fifth-elevation)',
      ...borderSetup,
      ...borderColor('var(--epods--color-border)'),
      ...commonSetup,
    };
  }
};

/* Styles ready for the version 4.0 */
/* DO NOT DELETE */

// export const dialogFooterStyles = (props: IDummyProps) => {
// 	const { size = 'default', kind = 'neutral' } = props;
// 	var borderColor = 'var(--epods--color-bluegrey-500)';
// 	var topPadding = 'var(--epods--space-inset-m)';

// 	if (kind === 'neutral') {
// 		borderColor = 'var(--epods--color-border-light)';
// 	}

// 	if (size === 'mini' || size === 'compact') {
// 		topPadding = 'var(--epods--space-inset-s2)';
// 	}

// 	return {
// 		borderTopWidth: '1px',
// 		borderTopStyle: 'solid',
// 		borderTopColor: borderColor,
// 		display: 'flex',
// 		justifyContent: 'flex-end',
// 		alignItems: 'center',
// 		marginTop: 'var(--epods--dialog-footer-margin)',
// 		paddingTop: topPadding,
// 		width: '100%',
// 	};
// };
