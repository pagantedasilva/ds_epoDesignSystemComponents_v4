import React from 'react';
import { MdPreview } from './utils';
import Handover_guide from './markdown/Handover_documentation.md';
import History_guide from './markdown/WIP_DESIGN_SYSTEM_HISTORY.md';
import './style.scss';

export default {
    title: 'Documentation',
};


export const Handover = () => {
    return <MdPreview page={Handover_guide} />
}
export const History = () => {
    return <MdPreview page={History_guide} />
}