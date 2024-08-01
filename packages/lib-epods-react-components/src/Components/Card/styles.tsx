import { StyleObject } from 'styletron-react';
import {
  borderColor,
  borderRadius,
  borderStyle,
  borderWidth,
  marginSize,
  paddingSize,
} from '../../Utilities/utils/Theming';
import { IDummyProps } from './types';

export const cardRootStyle = (props: IDummyProps): StyleObject => {
  return {
    ...paddingSize('0px', '0px', '0px', '0px'),
    height: props.expanded ? '100%' : 'auto',
    ...borderRadius('var(--epods--border-radius)'),
    ...borderWidth('1px'),
    ...borderStyle('solid'),
    ...borderColor('var(--epods--color-border-light)'),
    boxShadow: '0px 2px 4px rgba(94, 124, 143, 0.15)',
    backgroundColor: props.bodyBackgroundColor ?? 'var(--epods--color-bg)',
    overflow: 'hidden',
  } as StyleObject;
};

export const CardGeneralStyles = {
  cardTitleStyle: (props: IDummyProps): StyleObject => {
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
      ...withEllipsis,
      fontFamily: 'var(--epods--font-base)',
      fontSize: 'var(--epods--font-size-h4)',
      lineHeight: 'var(--epods--line-height-h4)',
      color: 'var(--epods--color-text-primary)',
      display: 'display',
      paddingRight: 'var(--epods--space-inset-s)',
      flexGrow: 1,
    } as StyleObject;
  },
  cardContentStyle: (): StyleObject => {
    const paddingValue = '0px';
    return {
      ...paddingSize(paddingValue, paddingValue, paddingValue, paddingValue),
      ...marginSize(paddingValue, paddingValue, paddingValue, paddingValue),
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      alignItems: 'stretch',
      overflow: 'hidden',
    };
  },
  cardBodyStyle: (size?: 'default' | 'compact', hideHeader?: boolean): StyleObject => {
    let paddingValue = 'var(--epods--space-inset-m)';
    if (size === 'compact') {
      paddingValue = 'var(--epods--space-inset-s)';
      if (hideHeader) {
        paddingValue = 'var(--epods--space-inset-s2)';
      }
    }
    return {
      ...paddingSize(paddingValue, paddingValue, paddingValue, paddingValue),
      ...marginSize('0', '0', '0', '0'),
      overflowY: 'hidden',
      flex: '1 1',
      position: 'static',
      color: 'var(--epods--color-text-primary)',
    };
  },
};
