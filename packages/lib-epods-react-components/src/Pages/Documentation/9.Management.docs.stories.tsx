import React from 'react';
import { MdPreview } from './utils';
import Meetings_and_ceremonies_guide from './markdown/Management/MEETINGS_AND_CEREMONIES.md';
import Task_management_guide from './markdown/Management/WIP_TASK_MANAGEMENT.md';
import Sync_management_guide from './markdown/Management/SYNC_MANAGEMENT.md';
import Release_management_guide from './markdown/Management/RELEASE_MANAGEMENT.md';
import './style.scss';

export default {
  title: 'Documentation/Management',
};

export const Sync_management = () => {
  return <MdPreview page={Sync_management_guide} />;
};
export const Meetings_and_ceremonies = () => {
  return <MdPreview page={Meetings_and_ceremonies_guide} />;
};
export const Task_management = () => {
  return <MdPreview page={Task_management_guide} />;
};
export const Release_management = () => {
  return <MdPreview page={Release_management_guide} />;
};
