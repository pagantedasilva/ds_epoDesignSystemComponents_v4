import React from 'react';
import { MdPreview } from './utils';
import Accessibility_guide from './markdown/Accessibility/WIP_ACCESSIBILITY.md';
import Axe_linter_guide from './markdown/Accessibility/AXE_LINTER.md';
import './style.scss';

export default {
    title: 'Documentation/Accessibility',
};

export const Accessibility = () => {
    return <MdPreview page={Accessibility_guide} />
}
export const Axe_linter = () => {
    return <MdPreview page={Axe_linter_guide} />
}