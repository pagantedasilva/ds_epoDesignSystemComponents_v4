export const rootStyles = {
  display: 'flex',
  flexDirection: 'var(--epods--landscapecard-flex-direction)',
  borderRadius: 'var(--epods--landscapecard-radius)',
  border: '1px solid var(--epods--landscapecard-border-color)',
  fontSize: '14px',
  lineHeight: '0px',
};

export const getThemebackground = (theme) => {
  // switch (theme) {
    // case 'default':
      return { backgroundColor: 'transparent' };
      // break;
    // case 'info':
      // return { backgroundColor: 'var(--epods--color-bg-info)' };
      // break;
    // default:
      // return {};
      // break;
  // }
};

export const imageRootStyles = {
  flex:'50%',
  alignItems: 'center',
  borderTop: '1px solid var(--epods--landscapecard-border-color)',
  maxWidth: '200px'
};

export const preHeaderRootStyles = {
  // lineHeight: '24px',
};

export const headerRootStyles = {
  display: 'flex',
  fontSize: 'var(--epods--landscapecard-header-font-size)',
  paddingBottom: 'var(--epods--landscapecard-header-padding-bottom)',
  marginBottom: 'var(--epods--landscapecard-header-margin-bottom)',
  // lineHeight: '24px',
};

export const buttonsRootStyles = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '15px',
  paddingTop: '48px',
  paddingBottom: 'var(--epods--landscapecard-padding-bottom)',
};

