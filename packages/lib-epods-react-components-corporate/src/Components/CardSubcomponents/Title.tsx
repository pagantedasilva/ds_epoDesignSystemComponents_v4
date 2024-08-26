import { StyleObject } from 'styletron-react';
import { createCardSubcomponent } from './utils/functions';

const rootStyles: StyleObject = {
  color: 'var(--epods--cardsubcomponent-title-color)',
  marginTop: 'var(--epods--cardsubcomponent-title-margin-top)',
  marginBottom: 'var(--epods--cardsubcomponent-title-margin-bottom)',
};

export const CardTitleSubcomponent = createCardSubcomponent(rootStyles, 'h5');
