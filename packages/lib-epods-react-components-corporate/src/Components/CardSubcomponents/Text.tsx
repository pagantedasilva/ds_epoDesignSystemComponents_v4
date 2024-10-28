import { StyleObject } from 'styletron-react';
import { createCardSubcomponent } from './utils/functions';

const rootStyles: StyleObject = {
  marginTop: 'var(--epods--cardsubcomponent-text-margin-top)',
  marginBottom: 'var(--epods--cardsubcomponent-text-margin-bottom)',
  fontSize: 'var(--epods--font-size-c5s)',
  lineHeight: 'var(--epods--line-height-c5s)',
};

export const CardTextSubcomponent = createCardSubcomponent(rootStyles, 'p');
