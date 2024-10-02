import React from 'react';
import { MdPreview } from './utils';
import Testing_guide from './markdown/Testing/WIP_Testing.md';
import './style.scss';

export default {
    title: 'Documentation/Testing',
};

export const TestingGuide = () => {
    return <MdPreview page={Testing_guide} />
}