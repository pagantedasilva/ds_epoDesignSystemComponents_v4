export const dialogStyles = {
  height: '85vh',
  overflow: 'auto',
  minHeight: 'fit-content',
  marginTop: '8px',
  marginBottom: '8px',
  marginRight: '8px',
  marginLeft: '8px',
} as const;

export const mimicTextArea = {
  backgroundColor: 'var(--epods--textarea-background-color-readonly)',
  borderColor: 'var(--epods--textarea-border-color-readonly)',
  borderRadius: 'var(--epods--border-radius)',
  borderStyle: 'solid',
  borderWidth: 'var(--epods--textarea-border-width)',
  color: 'var(--epods--textarea-text-color-disabled)',
  flexGrow: 1,
  overflow: 'auto',
  padding: 'var(--epods--textarea-default-padding-horizontal) var(--epods--textarea-default-padding-vertical)',
} as const;
