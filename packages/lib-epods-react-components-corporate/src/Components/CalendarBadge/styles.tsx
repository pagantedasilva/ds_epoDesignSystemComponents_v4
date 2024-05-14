import { StyleObject } from "src/Themes";
import { paddingSize } from '@epo/epods-react-components-neutral/src/Utilities/utils/Theming';

export const rootStyles = {
    width: 'var(--epods--calendarbadge-root-width)',
    boxShadow: 'var(--epods--calendarbadge-root-shadow)',
    borderRadius: 'var(--epods--calendarbadge-root-border-radius)',
    ...paddingSize('var(--epods--calendarbadge-root-padding-top)',
    'var(--epods--calendarbadge-root-padding-right)',
    'var(--epods--calendarbadge-root-padding-bottom)',
    'var(--epods--calendarbadge-root-padding-left)'),
    backgroundColor: 'var(--epods--calendarbadge-root-background-color)'
} as StyleObject;

export const calendarMonthStyles = {
    ...paddingSize('var(--epods--calendarbadge-month-padding-top)',
    'var(--epods--calendarbadge-month-padding-right)',
    'var(--epods--calendarbadge-month-padding-bottom)',
    'var(--epods--calendarbadge-month-padding-left)'),
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: 'var(--epods--font-primary-bold)',
    textTransform: 'uppercase',
    fontSize: 'var(--epods--calendarbadge-month-font-size)',
    lineHeight: 'var(--epods--calendarbadge-month-line-height)',
} as StyleObject;

export const calendarDayStyles = {
    ...paddingSize('var(--epods--calendarbadge-day-padding-top)',
    'var(--epods--calendarbadge-day-padding-right)',
    'var(--epods--calendarbadge-day-padding-bottom)',
    'var(--epods--calendarbadge-day-padding-left)'),
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    borderEndStartRadius: 'var(--epods--calendarbadge-day-border-radius)',
    borderEndEndRadius: 'var(--epods--calendarbadge-day-border-radius)',
    backgroundColor: 'var(--epods--calendarbadge-day-background-color)',
    color: 'var(--epods--calendarbadge-day-color)',
    fontFamily: 'var(--epods--font-primary)',
    fontSize: 'var(--epods--calendarbadge-day-font-size)',
    lineHeight: 'var(--epods--calendarbadge-day-line-height)',
    
} as StyleObject;