export const CalendarHeaderStyles = {
    backgroundColor: 'var(--epods--color-background-pill)',
    color: 'var(--epods--color-progress-steps)',
    fontSize: 'var(--epods--font-size-p)',
}
export const MonthHeaderStyles = {
    backgroundColor: 'var(--epods--color-background-pill)',
    color: 'var(--epods--color-progress-steps)',
    fontSize: 'var(--epods--font-size-p)',
}
export const MonthYearSelectButtonStyles = {
    color: 'var(--epods--color-progress-steps)',
    fontSize: 'var(--epods--font-size-p)',
    ':hover': {
        background: 'rgba(0,0,0,0.05)',
    },
    ':active': {
        background: 'transparent',
    },
    ':selected': {
        background: 'transparent',
    },
    ':focus': {
        background: 'rgba(0,0,0,0.05)',
        outlineColor: 'var(--epods--color-focus)',
        outlineWidth: '2px',
        outlineOffset: '-2px',
        outlineStyle: 'solid',
    },
}
export const NextButtonStyles = {
    color: 'var(--epods--color-progress-steps)',
    fontSize: 'var(--epods--font-size-p)',
    ':hover': {
        background: 'rgba(0,0,0,0.05)',
    },
    ':active': {
        background: 'transparent',
    },
    ':selected': {
        background: 'transparent',
    },
    ':focus': {
        background: 'rgba(0,0,0,0.05)',
        outlineColor: 'var(--epods--color-focus)',
        outlineWidth: '2px',
        outlineOffset: '-2px',
        outlineStyle: 'solid',
    },
}
export const PrevButtonStyles = {
    color: 'var(--epods--color-progress-steps)',
    fontSize: 'var(--epods--font-size-p)',
    ':hover': {
        background: 'rgba(0,0,0,0.05)',
    },
    ':active': {
        background: 'transparent',
    },
    ':selected': {
        background: 'transparent',
    },
    ':focus': {
        background: 'rgba(0,0,0,0.05)',
        outlineColor: 'var(--epods--color-focus)',
        outlineWidth: '2px',
        outlineOffset: '-2px',
        outlineStyle: 'solid',
    },
}
export const WeekdayHeaderStyles = {
    color: 'var(--epods--color-progress-steps)',
    fontSize: 'var(--epods--font-size-p)',
}
export const DayStyles = (_$isHighlighted: boolean, $selected: boolean, $isHovered: boolean) => {

    return {
        color: 'black',
        ':after': {
            backgroundColor: $isHovered 
            ? "var(--epods--color-signal-info-background)" 
            : $selected 
                ? "var(--epods--color-signal-info-stroke)" 
                : "var(--epods--color-signal-info-background)",
            borderTopRightRadius: '4px',
            borderBottomRightRadius: '4px',
            borderTopLeftRadius: '4px',
            borderBottomLeftRadius: '4px',
            fontSize: 'var(--epods--font-size-p)',
        },
    };
};