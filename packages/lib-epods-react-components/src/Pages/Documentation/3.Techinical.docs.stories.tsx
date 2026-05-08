import React from 'react';
import { MdPreview } from './utils';
import React_components_guide from './markdown/Technical/REACT_COMPONENTS.md';
import Iconography_guide from './markdown/Technical/WIP_ICONOGRAPHY.md';
import Iconography_v3 from './markdown/Technical/ICONOGRAPHY_V3.md';
import CKEditor_guide from './markdown/Technical/CKEDITOR_BUILD.md';
import CKEditor_component_guide from './markdown/Technical/CKEDITOR_COMPONENT.md';
import KeyboardShortcutManager_guide from './markdown/Technical/KEYBOARD_SHORTCUT_MANAGER.md';
import Fonts from './markdown/Technical/FONTS.md';

import './style.scss';

export default {
  title: 'Documentation/Technical solution',
};

export const React_components = () => {
  return <MdPreview page={React_components_guide} />;
};
export const Iconography = () => {
  return <MdPreview page={Iconography_guide} />;
};
export const DS_Iconography = () => {
  return <MdPreview page={Iconography_v3} />;
};
export const CKEditor_build = () => {
  return <MdPreview page={CKEditor_guide} />;
};
export const CKEditor_component = () => {
  return <MdPreview page={CKEditor_component_guide} />;
};
export const KeyboardShortcutManager = () => {
  return <MdPreview page={KeyboardShortcutManager_guide} />;
};

export const FontsDocs = () => {
  return <MdPreview page={Fonts} />;
};
