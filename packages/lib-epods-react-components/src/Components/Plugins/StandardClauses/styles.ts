export const dialogStyles = {
  height: '85vh',
  overflow: 'auto',
  minHeight: 'fit-content',
  marginTop: 'var(--epods--space-inset-s)',
  marginBottom: 'var(--epods--space-inset-s)',
  marginRight: 'var(--epods--space-inset-s)',
  marginLeft: 'var(--epods--space-inset-s)',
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
