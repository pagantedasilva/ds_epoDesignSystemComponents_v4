import React from 'react';
import { MdPreview } from './utils';
import React_components_guide from './markdown/Technical/REACT_COMPONENTS.md';
import Iconography_guide from './markdown/Technical/WIP_ICONOGRAPHY.md';
import React_corporate_guide from './markdown/Technical/WIP_REACT_CORPORATE.md';
import CKEditor_guide from './markdown/Technical/CKEDITOR_BUILD.md';
import CKEditor_component_guide from './markdown/Technical/CKEDITOR_COMPONENT.md';
import Product_patterns_guide from './markdown/Technical/WIP_PRODUCT_PATTERNS.md';

import './style.scss';

export default {
    title: 'Documentation/Technical solution',
};


export const React_components = () => {
    return <MdPreview page={React_components_guide} />
}
export const Iconography = () => {
    return <MdPreview page={Iconography_guide} />
}
export const React_corporate = () => {
    return <MdPreview page={React_corporate_guide} />
}  
export const CKEditor_build = () => {
    return <MdPreview page={CKEditor_guide} />
}
export const CKEditor_component = () => {
    return <MdPreview page={CKEditor_component_guide} />
}
export const Product_patterns = () => {
    return <MdPreview page={Product_patterns_guide} />
}