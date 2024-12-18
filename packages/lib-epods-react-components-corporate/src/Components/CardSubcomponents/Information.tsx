import { StyleObject } from 'styletron-react';
import { createCardSubcomponent } from './utils/functions';

const rootStyles: StyleObject = {
  color: 'var(--epods--cardsubcomponent-information-color)',
  fontSize: 'var(--epods--font-size-c5s)',
  lineHeight: 'var(--epods--line-height-c5s)',
  fontFamily: 'var(--epods--font-base-semibold)',
};

export const CardInformationSubcomponent = createCardSubcomponent(rootStyles);
