import React from 'react';
import { MdPreview } from './utils';
import Setup_guide from './markdown/Setup/SETUP.md';
import Gar_guide from './markdown/Setup/GAR_CONFIG.md';
import './style.scss';

export default {
    title: 'Documentation/Initial Setup',
};

export const Setup = () => {
    return <MdPreview page={Setup_guide} />
}
export const Gar = () => {
    return <MdPreview page={Gar_guide} />
}