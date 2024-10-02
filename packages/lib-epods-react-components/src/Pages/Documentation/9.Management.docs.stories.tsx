import React from 'react';
import { MdPreview } from './utils';
import Meetings_and_ceremonies_guide from './markdown/Management/WIP_MEETINGS_AND_CEREMONIES.md';
import Task_management_guide from './markdown/Management/WIP_TASK_MANAGEMENT.md';
import './style.scss';

export default {
    title: 'Documentation/Management',
};


export const Meetings_and_ceremonies = () => {
    return <MdPreview page={Meetings_and_ceremonies_guide} />
}
export const Task_management = () => {
    return <MdPreview page={Task_management_guide} />
}