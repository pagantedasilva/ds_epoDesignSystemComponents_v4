import React from 'react';
import { MdPreview } from './utils';
import CI_CD_guide from './markdown/Pipeline/CI_CD.md';
import SYNC_guide from './markdown/Pipeline/SYNC.md';
import './style.scss';

export default {
  title: 'Documentation/Pipeline',
};

export const CI_CD = () => {
  return <MdPreview page={CI_CD_guide} />;
};
export const SYNC = () => {
  return <MdPreview page={SYNC_guide} />;
};
