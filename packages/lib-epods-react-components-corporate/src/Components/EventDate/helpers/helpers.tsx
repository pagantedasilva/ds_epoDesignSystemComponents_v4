import React from 'react';
import { StyleObject } from 'src/Themes';
import { EventDateVariant, EventDateProps } from '../types';
import {
  monthRangeContainer,
  rootRangeStyles,
  rootColorStyles,
  colorMonthStyles,
  colorDayStyles,
  rootSimpleStyles,
  simpleDayStyles,
  simpleMonthStyles,
} from '../styles';

/**
 * Generates month range display based on variant
 */
export const buildMonthRangeDisplay = (
  startMonth: string | undefined,
  endMonth: string | undefined,
  css: (style: StyleObject) => string
): React.ReactNode => {
  if (!startMonth && !endMonth) return '';

  const range = [startMonth, endMonth].filter(Boolean).join(' - ');

  return <div className={css(monthRangeContainer)}>{range}</div>;
};

/**
 * Generates day range display
 */
export const buildDateRangeDisplay = (startDate?: string, endDate?: string): string =>
  [startDate, endDate].filter(Boolean).join(' - ');

/**
 * Gets range-specific root styles
 */
export const getRangeRootStyles = (variant: EventDateVariant): StyleObject => ({
  ...rootRangeStyles,
  ...(variant === 'simple' ? { boxShadow: 'var(--epods--eventdate-root-simple-shadow)' } : {}),
});

/**
 * Creates className builders for root, month, and day elements
 */
export const createClassNameBuilders = (
  variant: EventDateVariant,
  css: (style: StyleObject) => string,
  className: string | undefined,
  overrides: EventDateProps['overrides']
) => {
  const variantStyles = VARIANT_STYLES[variant];
  const makeClassName = (base: StyleObject, override?: StyleObject) => css({ ...base, ...(override ?? {}) });

  return {
    root: (style: StyleObject) => `${className ?? ''} ${css({ ...style, ...(overrides?.style ?? {}) })}`,
    month: () => makeClassName(variantStyles.month, overrides?.month?.style),
    day: () => makeClassName(variantStyles.day, overrides?.day?.style),
  };
};

/*
 * Variant - based styles mapping
 */
export const VARIANT_STYLES: Record<EventDateVariant, { root: StyleObject; month: StyleObject; day: StyleObject }> = {
  color: { root: rootColorStyles, month: colorMonthStyles, day: colorDayStyles },
  simple: { root: rootSimpleStyles, month: simpleMonthStyles, day: simpleDayStyles },
};
