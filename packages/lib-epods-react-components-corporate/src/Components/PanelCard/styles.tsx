export const rootStyles = {
    borderRadius: 'var(--epods--panelcard-radius)',
    paddingTop: 'var(--epods--panelcard-padding-top)',
    paddingBottom: 'var(--epods--panelcard-padding-bottom)',
    paddingRight: 'var(--epods--panelcard-padding-right)',
    paddingLeft: 'var(--epods--panelcard-padding-left)',
    border: '1px solid var(--epods--panelcard-border-color)',
    maxWidth: 'var(--epods--panelcard-width)'
}

export const getThemebackground = (theme) => {
    switch (theme) {
        case 'default':
            return { backgroundColor: "var(--epods--color-bg-light)" }
            break;
        case 'info':
            return { backgroundColor: "var(--epods--color-bg-info)" }
            break;
        default:
            return {}
            break;
    }
}

export const headerRootStyles = {
    display: 'flex',
    alignItems: 'center',
    gap: 'var(--epods--space-inset-m)',
    paddingBottom: 'var(--epods--panelcard-header-padding-bottom)',
    marginBottom: 'var(--epods--panelcard-header-margin-bottom)',
    borderBottom: '1px solid var(--epods--panelcard-border-color)',
}

export const footerRootStyles = {
    display: 'flex',
    alignItems: 'center',
    gap: 'var(--epods--space-inset-m)',
    paddingTop: 'var(--epods--panelcard-footer-padding-top)',
    marginTop: 'var(--epods--panelcard-footer-margin-top)',
    borderTop: '1px solid var(--epods--panelcard-border-color)',
}