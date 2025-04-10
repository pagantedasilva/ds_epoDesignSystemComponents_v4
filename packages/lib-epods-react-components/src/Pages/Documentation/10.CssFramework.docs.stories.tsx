import React from 'react';
import { MdPreview } from './utils';
import Stylesheet from './markdown/CssFramework/STYLESHEET_GUIDE.md';
import './style.scss';

export default {
    title: 'Documentation/CSS Framework',
};

export const Stylesheet_guide = () => {
    return <MdPreview page={Stylesheet} />
}