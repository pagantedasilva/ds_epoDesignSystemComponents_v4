import { StyleObject } from '@epo/epods-react-components';

export const navigationItemWrapperStyles = (isExpanded, isActive, theme, isCard) => {
  return {
    cursor: 'pointer',
    display: 'flex',
    // justifyContent: 'space-between',
    justifyContent: isCard? 'center' : 'space-between',
    alignItems: 'center',
    //width: !isExpanded ? 'var(--epods--space-inset-xl)' : '100%',
    width: '100%',
    minWidth: '48px', //TODO: crear vble propia, no usar de espaciados que son para margenes y paddings
    minHeight: '48px',
    color: 'var(--epods--color-corporate-neutral-white)',
    borderRadius: 'var(--epods--border-radius)',
    borderWidth: '0',
    paddingTop: 'var(--epods--space-inset-s)',
    paddingLeft: 'var(--epods--space-inset-s)',
    paddingBottom: 'var(--epods--space-inset-s)',
    paddingRight: 'var(--epods--space-inset-s)',
    backgroundColor: isActive
      ? 'var(--epods--color-corporate-red)'
      : theme == 'secondary'
        ? 'var(--epods--color-corporate-cool-grey-35)'
        : 'transparent',
    ':hover': {
      backgroundColor: !isActive ? 'var(--epods--color-corporate-cool-grey-35)' : 'var(--epods--color-corporate-red)',
    },
    overflow: 'hidden',
    ':focus': {
      outline: 'none',
      boxShadow: '0 0 0 4px #00D3FF66, #00D3FF66 0 0 0 2px',
    },
    marginBottom: 'var(--epods--space-inset-xxs)',
    transition: 'opacity 1s ease, visibility 1s ease'
  };
};

export const navigationItemStyles: StyleObject = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: 'var(--epods--space-inset-s)',
};

export const navigationCardStyles: StyleObject = {
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: 'var(--epods--space-inset-s)',
};

export const navigationItemTextStyles = (isExpanded) => {
  return {
    fontSize: '15px',
    lineHeight: '22.5px',
    opacity: isExpanded ? 1 : 0,
    transition: 'opacity 1s ease',
  } as StyleObject;
};

export const navigationItemBadgeStyles = (isExpanded) => {
  return {
    position: 'relative',
    top: !isExpanded ? '-16px' : '0px',
  } as StyleObject;
};
