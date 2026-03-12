import { StyleObject } from 'src/Themes';
import { paddingSize } from '@epo/epods-react-components/lib/Utilities/utils/Theming';
import { EVENT_DATE_ELEMENTS, EventDateElement } from './types';

const calendarBadgeMonthColor =
  'linear-gradient(180deg, var(--epods--eventdate-color-month-border-colour-gradient-first) 0%, var(--epods--eventdate-color-month-border-colour-gradient-second) 100%)' as const;

const flexCenter = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
} as const;

const createPaddingStyleFor = (element: keyof EventDateElement) =>
  paddingSize(
    `var(--epods--eventdate-${element}-padding-top)`,
    `var(--epods--eventdate-${element}-padding-right)`,
    `var(--epods--eventdate-${element}-padding-bottom)`,
    `var(--epods--eventdate-${element}-padding-left)`
  );

const createRootSimplePadding = () =>
  paddingSize(
    'var(--epods--eventdate-root-simple-padding-top)',
    'var(--epods--eventdate-root-simple-padding)',
    'var(--epods--eventdate-root-simple-padding)',
    'var(--epods--eventdate-root-simple-padding)'
  );

export const rootSimpleStyles: StyleObject = {
  ...createRootSimplePadding(),
  display: 'inline-grid',
  minWidth: 'var(--epods--eventdate-root-simple-min-width)',
  boxShadow: 'var(--epods--eventdate-root-simple-shadow)',
  borderRadius: 'var(--epods--eventdate-root-simple-border-radius)',
  backgroundColor: 'var(--epods--eventdate-root-simple-background-color)',
};

export const simpleMonthStyles: StyleObject = {
  ...createPaddingStyleFor(EVENT_DATE_ELEMENTS.month),
  ...flexCenter,
  width: '100%',
  fontFamily: 'var(--epods--font-base)',
  fontWeight: 'var(--epods--eventdate-month-font-weight)',
  textTransform: 'uppercase',
  fontSize: 'var(--epods--eventdate-month-font-size)',
  lineHeight: 'var(--epods--eventdate-month-line-height)',
};

export const simpleDayStyles: StyleObject = {
  ...createPaddingStyleFor(EVENT_DATE_ELEMENTS.day),
  ...flexCenter,
  width: '100%',
  borderEndStartRadius: 'var(--epods--eventdate-day-border-radius)',
  borderEndEndRadius: 'var(--epods--eventdate-day-border-radius)',
  backgroundColor: 'var(--epods--eventdate-day-background-color)',
  color: 'var(--epods--eventdate-day-color)',
  fontFamily: 'var(--epods--font-base)',
  fontSize: 'var(--epods--eventdate-day-font-size)',
  lineHeight: 'var(--epods--eventdate-day-line-height)',
};

export const rootColorStyles: StyleObject = {
  display: 'inline-grid',
  minWidth: 'var(--epods--eventdate-root-color-min-width)',
};

export const colorMonthStyles: StyleObject = {
  ...createPaddingStyleFor(EVENT_DATE_ELEMENTS.month),
  ...flexCenter,
  width: '100%',
  fontFamily: 'var(--epods--font-base)',
  textTransform: 'uppercase',
  fontSize: 'var(--epods--font-size-c6)',
  lineHeight: 'var(--epods--line-height-c6)',
  color: 'var(--epods--color-corporate-neutral-white)',
  background: calendarBadgeMonthColor,
  borderTopLeftRadius: 'var(--epods--eventdate-day-border-radius)',
  borderTopRightRadius: 'var(--epods--eventdate-day-border-radius)',
};

export const colorDayStyles: StyleObject = {
  ...createPaddingStyleFor(EVENT_DATE_ELEMENTS.day),
  ...flexCenter,
  width: '100%',
  borderEndStartRadius: 'var(--epods--eventdate-day-border-radius)',
  borderEndEndRadius: 'var(--epods--eventdate-day-border-radius)',
  border: '1px solid var(--epods--eventdate-color-day-border-colour)',
  borderTop: 'var(--epods--eventdate-color-day-border-top)',
  borderBottomLeftRadius: 'var(--epods--eventdate-day-border-radius)',
  borderBottomRightRadius: 'var(--epods--eventdate-day-border-radius)',
  backgroundColor: 'var(--epods--color-corporate-neutral-white)',
  color: 'var(--epods--eventdate-color-day-color)',
  fontFamily: 'var(--epods--font-base)',
  fontSize: 'var(--epods--font-size-p)',
  lineHeight: 'var(--epods--line-height-p)',
};

export const rootRangeStyles: StyleObject = {
  ...createRootSimplePadding(),
  display: 'inline-grid',
  minWidth: 'var(--epods--eventdate-root-range-min-width)',
  borderRadius: 'var(--epods--eventdate-day-border-radius)',
};

export const monthRangeContainer: StyleObject = {
  display: 'flex',
  justifyContent: 'center',
  whiteSpace: 'nowrap',
  width: '100%',
  fontSize: 'var(--epods--eventdate-month-font-size)',
  lineHeight: 'var(--epods--eventdate-month-line-height)',
};
