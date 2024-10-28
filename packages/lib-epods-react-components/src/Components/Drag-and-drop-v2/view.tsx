import React from 'react';
import { IDummyProps } from './types';
import * as meta from '../../meta-data.json';

export const View = (props: IDummyProps) => {
  return <div data-epo={`epo-dragAndDrop-${meta.version}`}>test</div>;
};
