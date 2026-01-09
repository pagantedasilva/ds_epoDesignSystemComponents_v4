import { StyleObject } from 'src/Themes';
import { paddingSize } from '@epo/epods-react-components/lib/Utilities/utils/Theming';

export const rootMenuStyles = (isOpen: boolean): StyleObject => ({
  position: 'fixed',
  top: 0,
  right: 0,
  height: '100vh',
  width: '100%',
  backgroundColor: '#fff',
  boxShadow: '-2px 0 8px rgba(0,0,0,0.1)',
  transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
  transition: 'transform 0.6s ease',
  zIndex: 10,
  display: 'flex',
  flexDirection: 'column',
  overflow: 'hidden',
});

export const headerSectionStyles: StyleObject = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  paddingLeft: 'var(--epods--space-inset-m2)',
  flexDirection: 'row',
};
export const LeftHeaderContainerStyles: StyleObject = {
  display: 'flex',
  alignItems: 'center',
  gap: 'var(--epods--space-inset-m)',
};

export const RightHeaderContainerStyles: StyleObject = {
  ...paddingSize(
    'var(--epods--space-inset-s)',
    'var(--epods--space-inset-s)',
    'var(--epods--space-inset-s)',
    'var(--epods--space-inset-s)'
  ),
  backgroundColor: 'var(--epods--color-corporate-cool-grey-97)',
};

export const MainContentContainerStyles: StyleObject = {
  ...paddingSize(
    'var(--epods--space-inset-m)',
    'var(--epods--space-inset-m)',
    'var(--epods--space-inset-m)',
    'var(--epods--space-inset-m)'
  ),
  height: '100%',
  flexGrow: 1,
  overflowY: 'auto',
  backgroundColor: 'var(--epods--color-corporate-cool-grey-97)',
};
