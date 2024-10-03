import React from 'react';
import { MdPreview } from './utils';
import CI_CD_guide from './markdown/Pipeline/CI_CD.md';
import './style.scss';

export default {
    title: 'Documentation/Pipeline',
};

export const CI_CD = () => {
    return <MdPreview page={CI_CD_guide} />
}