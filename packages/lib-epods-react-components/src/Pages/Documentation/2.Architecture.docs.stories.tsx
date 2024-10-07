import React from 'react';
import { MdPreview } from './utils';
import Environments_guide from './markdown/Architecture/WIP_ENVIRONMENTS.md';
import Overview_guide from './markdown/Architecture/WIP_OVERVIEW.md';
import Theming_guide from './markdown/Architecture/WIP_THEMING.md';
import './style.scss';

export default {
    title: 'Documentation/Architecture',
};


export const Overview = () => {
    return <MdPreview page={Overview_guide} />
}
export const Environments = () => {
    return <MdPreview page={Environments_guide} />
}
export const Theming = () => {
    return <MdPreview page={Theming_guide} />
}