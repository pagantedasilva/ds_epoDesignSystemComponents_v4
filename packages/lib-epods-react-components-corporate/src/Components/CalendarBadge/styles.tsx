import { StyleObject } from 'src/Themes';
import { paddingSize } from '@epo/epods-react-components/lib/Utilities/utils/Theming';

export const rootStyles: StyleObject = {
  width: 'var(--epods--calendarbadge-root-width)',
  boxShadow: 'var(--epods--calendarbadge-root-shadow)',
  borderRadius: 'var(--epods--calendarbadge-root-border-radius)',
  ...paddingSize(
    'var(--epods--calendarbadge-root-padding-top)',
    'var(--epods--calendarbadge-root-padding-right)',
    'var(--epods--calendarbadge-root-padding-bottom)',
    'var(--epods--calendarbadge-root-padding-left)'
  ),
  backgroundColor: 'var(--epods--calendarbadge-root-background-color)',
};

export const calendarMonthStyles: StyleObject = {
  ...paddingSize(
    'var(--epods--calendarbadge-month-padding-top)',
    'var(--epods--calendarbadge-month-padding-right)',
    'var(--epods--calendarbadge-month-padding-bottom)',
    'var(--epods--calendarbadge-month-padding-left)'
  ),
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  fontFamily: 'var(--epods--font-base-bold)',
  textTransform: 'uppercase',
  fontSize: 'var(--epods--calendarbadge-month-font-size)',
  lineHeight: 'var(--epods--calendarbadge-month-line-height)',
};

export const calendarDayStyles: StyleObject = {
  ...paddingSize(
    'var(--epods--calendarbadge-day-padding-top)',
    'var(--epods--calendarbadge-day-padding-right)',
    'var(--epods--calendarbadge-day-padding-bottom)',
    'var(--epods--calendarbadge-day-padding-left)'
  ),
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  borderEndStartRadius: 'var(--epods--calendarbadge-day-border-radius)',
  borderEndEndRadius: 'var(--epods--calendarbadge-day-border-radius)',
  backgroundColor: 'var(--epods--calendarbadge-day-background-color)',
  color: 'var(--epods--calendarbadge-day-color)',
  fontFamily: 'var(--epods--font-base)',
  fontSize: 'var(--epods--calendarbadge-day-font-size)',
  lineHeight: 'var(--epods--calendarbadge-day-line-height)',
};

export const rootEventStyles: StyleObject = {
  width: '67px',
  borderRadius: 'var(--epods--calendarbadge-root-border-radius)',
  border: '1px solid #BF1006',
  backgroundColor: 'white',
};

export const eventMonthStyles: StyleObject = {
  ...paddingSize(
    'var(--epods--calendarbadge-month-padding-top)',
    'var(--epods--calendarbadge-month-padding-right)',
    'var(--epods--calendarbadge-month-padding-bottom)',
    'var(--epods--calendarbadge-month-padding-left)'
  ),
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  fontFamily: 'var(--epods--font-base)',
  textTransform: 'uppercase',
  fontSize: 'var(--epods--font-size-c6)',
  lineHeight: 'var(--epods--line-height-c6)',
  color: 'white',
  background: 'linear-gradient(180deg, #BF1006 0%, #E1250E 100%)',
};

export const eventDayStyles: StyleObject = {
  ...paddingSize(
    'var(--epods--calendarbadge-day-padding-top)',
    'var(--epods--calendarbadge-day-padding-right)',
    'var(--epods--calendarbadge-day-padding-bottom)',
    'var(--epods--calendarbadge-day-padding-left)'
  ),
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  borderEndStartRadius: 'var(--epods--calendarbadge-day-border-radius)',
  borderEndEndRadius: 'var(--epods--calendarbadge-day-border-radius)',
  backgroundColor: 'white',
  color: 'black',
  fontFamily: 'var(--epods--font-base)',
  fontSize: 'var(--epods--font-size-p)',
  lineHeight: 'var(--epods--line-height-p)',
};
