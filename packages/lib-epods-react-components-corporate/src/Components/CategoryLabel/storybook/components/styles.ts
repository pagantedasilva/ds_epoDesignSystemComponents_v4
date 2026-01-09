import { StyleObject } from 'styletron-standard';

const flexColumn: StyleObject = {
  display: 'flex',
  flexDirection: 'column',
};

const flexRow: StyleObject = {
  display: 'flex',
  flexDirection: 'row',
};

const center: StyleObject = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
};

const smallText: StyleObject = {
  fontSize: 'var(--epods--font-size-small)',
  lineHeight: 'var(--epods--line-height-small)',
  fontWeight: 'var(--epods--text-semibold-font-weight)',
};

const cardText: StyleObject = {
  fontSize: 'var(--epods--font-size-card)',
  lineHeight: 'var(--epods--line-height-small)',
};

export const styles = {
  cardSection: {
    width: '456px',
    position: 'relative',
    backgroundColor: 'var(--epods--color-corporate-neutral-white)',
    border: 'var(--epods--border-width) solid var(--epods--color-corporate-cool-grey-78)',
    boxSizing: 'border-box',
    paddingBottom: 'var(--epods--space-inset-m)',
    gap: 'var(--epods--space-inset-m)',
    textAlign: 'left',
    fontSize: 'var(--epods--font-size-c6)',
    borderRadius: 'var(--epods--border-radius)',
    ...flexColumn,
  },
  topSection: {
    alignSelf: 'stretch',
    borderRadius: 'var(--epods--border-radius) var(--epods--border-radius) 0 0',
    height: 'var(--epods--space-inset-l)',
    alignItems: 'flex-end',
    position: 'relative',
    ...flexColumn,
  },
  CategoryLabel: {
    top: 'var(--epods--space-inset-m)',
    left: 0,
    zIndex: 1,
    position: 'absolute',
  },
  cardContextMenu: {
    top: 'var(--epods--space-inset-s2)',
    right: 'var(--epods--space-inset-s2)',
    justifyContent: 'flex-end',
    position: 'absolute',
    ...flexRow,
  },
  contentSection: {
    alignSelf: 'stretch',
    gap: 'var(--epods--space-inset-m)',
    padding: '0 var(--epods--space-inset-m)',
    color: 'var(--epods--color-corporate-cool-grey-15)',
    ...flexColumn,
    ...cardText,
  },
  cardText: {
    textWrap: 'wrap',
    maxWidth: '90%',
    gap: 'var(--epods--space-inset-xs2)',
    ...flexColumn,
  },
  dateText: {
    padding: '2px 0',
    color: 'var(--epods--color-corporate-cool-grey-47)',
    ...smallText,
  },
  epoAnnualReview: {
    fontSize: 'var(--epods--font-size-h5)',
    lineHeight: 'var(--epods--line-height-h5)',
    fontWeight: 'var(--epods--text-h5-font-weight)',
  },
  theEpoPublished: {
    lineHeight: 'var(--epods--line-height-small)',
    whiteSpace: 'pre-wrap',
  },
  chipgroup: {
    alignItems: 'center',
    gap: 'var(--epods--space-inset-xs2)',
    ...flexRow,
  },
  facebookBadge: {
    width: 'var(--epods--icon-medium-2)',
    height: 'var(--epods--icon-medium-2)',
    right: 'var(--epods--space-inset-m)',
    bottom: 'var(--epods--space-inset-m)',
    backgroundColor: 'var(--epods--color-corporate-primary-blue-40)',
    position: 'absolute',
    borderRadius: 'var(--epods--border-radius)',
    ...center,
  },
  mediaWrapper: {
    alignSelf: 'stretch',
    minWidth: '180px',
    height: '214px',
    position: 'relative',
    overflow: 'hidden',
    borderRadius: 'var(--epods--border-radius) var(--epods--border-radius) 0 0',
  },
  mediaImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },
  link: {
    color: 'var(--epods--color-corporate-primary-blue-40)',
  },
  footer: {
    alignItems: 'center',
    gap: 'var(--epods--space-inset-m)',
    flexWrap: 'wrap',
    ...flexRow,
  },
  avatar: {
    width: '40px',
    height: '40px',
    borderRadius: '999px',
    backgroundColor: 'var(--epods--color-corporate-red-47)',
    overflow: 'hidden',
    ...center,
  },
  accountName: {
    color: 'var(--epods--color-corporate-cool-grey-15)',
    flex: '1 1 0',
    ...cardText,
  },
} as { [key: string]: StyleObject };
