import React, { useEffect, useState } from 'react';
import { Button } from '../../Components/Button';
import { Dropdown } from '../../Components/Dropdown';
import { MIcon } from '../../Components/Icon';
import { Input } from '../../Components/Input';
import { RadioGroup } from '../../Components/Radio-group';
import { Label } from '../../Components/Typography';

//GLOBAL
export const assetsNeutralVariablesTypes = {
  spacing: {
    id: 'spacing',
    label: 'Spacing',
    vars: [
      { label: 'inset-xxxs', id: 'var(--epods--space-inset-xxxs)' },
      { label: 'inset-xxs', id: 'var(--epods--space-inset-xxs)' },
      { label: 'inset-xs', id: 'var(--epods--space-inset-xs)' },
      { label: 'inset-xs2', id: 'var(--epods--space-inset-xs2)' },
      { label: 'inset-s', id: 'var(--epods--space-inset-s)' },
      { label: 'inset-s2', id: 'var(--epods--space-inset-s2)' },
      { label: 'inset-s3', id: 'var(--epods--space-inset-s3)' },
      { label: 'inset-m', id: 'var(--epods--space-inset-m)' },
      { label: 'inset-m1', id: 'var(--epods--space-inset-m1)' },
      { label: 'inset-m2', id: 'var(--epods--space-inset-m2)' },
      { label: 'inset-l', id: 'var(--epods--space-inset-l)' },
      { label: 'inset-xl', id: 'var(--epods--space-inset-xl)' },
      { label: 'inset-xxl', id: 'var(--epods--space-inset-xxl)' },
    ],
  },
  sizing: { id: 'sizing', label: 'Sizing', vars: [] },
  typography: {
    id: 'typography',
    label: 'Typography',
    vars: [
      { label: 'font-size-p', id: 'var(--epods--font-size-p)' },
      { label: 'font-size-h1', id: 'var(--epods--font-size-h1)' },
      { label: 'font-size-h2', id: 'var(--epods--font-size-h2)' },
      { label: 'font-size-h3', id: 'var(--epods--font-size-h3)' },
      { label: 'font-size-h4', id: 'var(--epods--font-size-h4)' },
      { label: 'font-size-h5', id: 'var(--epods--font-size-h5)' },
      { label: 'font-size-h6', id: 'var(--epods--font-size-h6)' },
      { label: 'font-size-link', id: 'var(--epods--font-size-link)' },
      { label: 'font-size-c5', id: 'var(--epods--font-size-c5)' },
      { label: 'font-size-c5s', id: 'var(--epods--font-size-c5s)' },
      { label: 'font-size-c6', id: 'var(--epods--font-size-c6)' },

      { label: 'line-height-p', id: 'var(--epods--line-height-p)' },
      { label: 'line-height-h1', id: 'var(--epods--line-height-h1)' },
      { label: 'line-height-h2', id: 'var(--epods--line-height-h2)' },
      { label: 'line-height-h3', id: 'var(--epods--line-height-h3)' },
      { label: 'line-height-h4', id: 'var(--epods--line-height-h4)' },
      { label: 'line-height-h5', id: 'var(--epods--line-height-h5)' },
      { label: 'line-height-h6', id: 'var(--epods--line-height-h6)' },
      { label: 'line-height-link', id: 'var(--epods--line-height-link)' },
      { label: 'line-height-c5', id: 'var(--epods--line-height-c5)' },
      { label: 'line-height-c5s', id: 'var(--epods--line-height-c5s)' },
      { label: 'line-height-c6', id: 'var(--epods--line-height-c6)' },

      { label: 'font-base', id: 'var(--epods--font-base)' },
      { label: 'font-base-semibold', id: 'var(--epods--font-base-semibold)' },
      { label: 'font-base-bold', id: 'var(--epods--font-base-bold)' },
    ],
  },
  iconography: {
    id: 'iconography',
    label: 'Iconography',
    vars: [
      { label: 'icon-x-small', id: 'var(--epods--icon-x-small)' },
      { label: 'icon-small', id: 'var(--epods--icon-small)' },
      { label: 'icon-size-small', id: 'var(--epods--icon-size-small)' },
      { label: 'icon-medium', id: 'var(--epods--icon-medium)' },
      { label: 'icon-medium-2', id: 'var(--epods--icon-medium-2)' },
      { label: 'icon-large', id: 'var(--epods--icon-large)' },
      { label: 'icon-x-large', id: 'var(--epods--icon-x-large)' },
    ],
  },
  borders: {
    id: 'borders',
    label: 'Borders',
    vars: [
      { label: 'border-radius', id: 'var(--epods--border-radius)' },
      { label: 'border-radius-sm', id: 'var(--epods--border-radius-sm)' },
      { label: 'border-radius-lg', id: 'var(--epods--border-radius-lg)' },
      { label: 'border-radius-badge', id: 'var(--epods--border-radius-badge)' },
      { label: 'border-radius-tag', id: 'var(--epods--border-radius-tag)' },
      { label: 'border-width', id: 'var(--epods--border-width)' },
    ],
  },
  label: {
    id: 'Label',
    label: 'Others',
    vars: [
      { label: 'font-size-p', id: 'var(--epods--font-size-p)' },
      { label: 'font-size-h1', id: 'var(--epods--font-size-h1)' },
      { label: 'font-size-h2', id: 'var(--epods--font-size-h2)' },
      { label: 'font-size-h3', id: 'var(--epods--font-size-h3)' },
      { label: 'font-size-h4', id: 'var(--epods--font-size-h4)' },
      { label: 'font-size-h5', id: 'var(--epods--font-size-h5)' },
      { label: 'font-size-h6', id: 'var(--epods--font-size-h6)' },
      { label: 'font-size-link', id: 'var(--epods--font-size-link)' },
      { label: 'font-size-c5', id: 'var(--epods--font-size-c5)' },
      { label: 'font-size-c5s', id: 'var(--epods--font-size-c5s)' },
      { label: 'font-size-c6', id: 'var(--epods--font-size-c6)' },

      { label: 'line-height-p', id: 'var(--epods--line-height-p)' },
      { label: 'line-height-h1', id: 'var(--epods--line-height-h1)' },
      { label: 'line-height-h2', id: 'var(--epods--line-height-h2)' },
      { label: 'line-height-h3', id: 'var(--epods--line-height-h3)' },
      { label: 'line-height-h4', id: 'var(--epods--line-height-h4)' },
      { label: 'line-height-h5', id: 'var(--epods--line-height-h5)' },
      { label: 'line-height-h6', id: 'var(--epods--line-height-h6)' },
      { label: 'line-height-link', id: 'var(--epods--line-height-link)' },
      { label: 'line-height-c5', id: 'var(--epods--line-height-c5)' },
      { label: 'line-height-c5s', id: 'var(--epods--line-height-c5s)' },
      { label: 'line-height-c6', id: 'var(--epods--line-height-c6)' },

      { label: 'font-base', id: 'var(--epods--font-base)' },
      { label: 'font-base-semibold', id: 'var(--epods--font-base-semibold)' },
      { label: 'font-base-bold', id: 'var(--epods--font-base-bold)' },
    ],
  },
  caption: {
    id: 'Caption',
    label: 'Others',
    vars: [
      { label: 'font-size-p', id: 'var(--epods--font-size-p)' },
      { label: 'font-size-h1', id: 'var(--epods--font-size-h1)' },
      { label: 'font-size-h2', id: 'var(--epods--font-size-h2)' },
      { label: 'font-size-h3', id: 'var(--epods--font-size-h3)' },
      { label: 'font-size-h4', id: 'var(--epods--font-size-h4)' },
      { label: 'font-size-h5', id: 'var(--epods--font-size-h5)' },
      { label: 'font-size-h6', id: 'var(--epods--font-size-h6)' },
      { label: 'font-size-link', id: 'var(--epods--font-size-link)' },
      { label: 'font-size-c5', id: 'var(--epods--font-size-c5)' },
      { label: 'font-size-c5s', id: 'var(--epods--font-size-c5s)' },
      { label: 'font-size-c6', id: 'var(--epods--font-size-c6)' },

      { label: 'line-height-p', id: 'var(--epods--line-height-p)' },
      { label: 'line-height-h1', id: 'var(--epods--line-height-h1)' },
      { label: 'line-height-h2', id: 'var(--epods--line-height-h2)' },
      { label: 'line-height-h3', id: 'var(--epods--line-height-h3)' },
      { label: 'line-height-h4', id: 'var(--epods--line-height-h4)' },
      { label: 'line-height-h5', id: 'var(--epods--line-height-h5)' },
      { label: 'line-height-h6', id: 'var(--epods--line-height-h6)' },
      { label: 'line-height-link', id: 'var(--epods--line-height-link)' },
      { label: 'line-height-c5', id: 'var(--epods--line-height-c5)' },
      { label: 'line-height-c5s', id: 'var(--epods--line-height-c5s)' },
      { label: 'line-height-c6', id: 'var(--epods--line-height-c6)' },

      { label: 'font-base', id: 'var(--epods--font-base)' },
      { label: 'font-base-semibold', id: 'var(--epods--font-base-semibold)' },
      { label: 'font-base-bold', id: 'var(--epods--font-base-bold)' },
    ],
  },
  checkbox: { id: 'Checkbox', label: 'Others', vars: [] },
  radio: { id: 'Radio', label: 'Others', vars: [] },
  toggle: { id: 'Toggle', label: 'Others', vars: [] },
  others: { id: 'others', label: 'Others', vars: [] },
};

export const _variables = {
  text: {
    '--epods--color-text-primary': 'var(--epods--color-grey-950)',
    '--epods--color-text-secondary': 'var(--epods--color-grey-600)',
    '--epods--color-text-disabled': 'var(--epods--color-grey-600)',
    '--epods--color-text-primary-action': 'var(--epods--color-blue-a-700)',
    '--epods--color-text-inverted': 'var(--epods--color-grey-0)',
    '--epods--color-text-ds-blue': 'var(--epods--color-bluegrey-500)',
    '--epods--color-text-ds-dark': 'var(--epods--color-bluegrey-800)',
  },
  border: {
    '--epods--color-border': 'var(--epods--color-bluegrey-500)',
    '--epods--color-border-light': 'var(--epods--color-bluegrey-100); /* CUSTOM *',
    '--epods--color-border-active': 'var(--epods--color-bluegrey-950)',
    '--epods--color-border-bg': 'var(--epods--color-grey-0)',
    '--epods--color-border-focus': 'var(--epods--color-blue-a-700); /* var(--epods--color-cyan-a-400); *',
  },
  background: {
    '--epods--color-bg-canvas': 'var(--epods--color-grey-100)',
    '--epods--color-bg': 'var(--epods--color-grey-0)',
    '--epods--color-bg-light': 'var(--epods--color-grey-50); //NEW TABLE STRIPPE',
    '--epods--color-bg-transparent': 'transparent',
    '--epods--color-bg-primary': 'var(--epods--color-blue-a-700)',
    '--epods--color-bg-secondary': 'var(--epods--color-bluegrey-50)',
    '--epods--color-bg-tertiary': 'var(--epods--color-grey-0)',
    '--epods--color-bg-toggle': 'var(--epods--color-grey-0)',
    '--epods--color-bg-heading': 'var(--epods--color-grey-100)',
    '--epods--color-bg-inactive': 'var(--epods--color-bluegrey-100)',
    '--epods--color-bg-inactive-boxes': 'var(--epods--color-bluegrey-200)',
    '--epods--color-bg-overlays': 'var(--epods--color-bluegrey-800)',
    '--epods--color-bg-visited': 'var(--epods--color-bluegrey-50)',
    '--epods--color-bg-input': 'var(--epods--color-grey-0)',
    '--epods--color-bg-input-readonly': 'var(--epods--color-bluegrey-50)',
    '--epods--color-bg-backdrop': 'rgba(11, 12, 12, 0.85)',
    '--epods--color-bg-info': 'var(--epods--color-blue-50)',
    '--epods--color-bg-ds': 'var(--epods--color-bluegrey-500); // NOT IN FIGMA',
    '--epods--color-bg-autofill': 'var(--epods--color-yellow-100); // NEW ARE THE COMPONENTS USING IT',
  },
  backgroundhover: {
    '--epods--color-bg-hover': 'var(--epods--color-bluegrey-50)',
    '--epods--color-bg-primary-hover': 'var(--epods--color-blue-700)',
    '--epods--color-bg-secondary-hover': 'var(--epods--color-grey-100)',
    '--epods--color-bg-tertiary-hover': 'var(--epods--color-bluegrey-50)',
    '--epods--color-bg-toggle-hover': 'var(--epods--color-bluegrey-100)',
    '--epods--color-bg-heading-hover': 'var(--epods--color-bluegrey-50)',
    '--epods--color-bg-inactive-boxes-hover': 'var(--epods--color-bluegrey-100)',
  },
  backgroundactive: {
    '--epods--color-bg-active': 'var(--epods--color-blue-50)',
    '--epods--color-bg-primary-active': 'var(--epods--color-blue-900)',
    '--epods--color-bg-secondary-active': 'var(--epods--color-bluegrey-200)',
    '--epods--color-bg-tertiary-active': 'var(--epods--color-bluegrey-100)',
    '--epods--color-bg-toggle-active': 'var(--epods--color-blue-50)',
    '--epods--color-bg-highlight-active': 'var(--epods--color-blue-a-100)',
  },
  backgrounddisabled: {
    '--epods--color-bg-primary-disabled': 'var(--epods--color-blue-100)',
    '--epods--color-bg-secondary-disabled': 'var(--epods--color-grey-0)',
    '--epods--color-bg-tertiary-disabled': 'var(--epods--color-grey-0)',
    '--epods--color-bg-toggle-disabled': 'var(--epods--color-grey-0)',
    '--epods--color-bg-inactive-boxes-disabled': 'var(--epods--color-bluegrey-50)',
  },
  elevation: {
    '--epods--color-bg-first-elevation': 'var(--epods--color-grey-0)',
    '--epods--color-bg-second-elevation': 'var(--epods--color-grey-0)',
    '--epods--color-bg-third-elevation': 'var(--epods--color-grey-0)',
    '--epods--color-bg-forth-elevation': 'var(--epods--color-grey-0)',
    '--epods--color-bg-fifth-elevation': 'var(--epods--color-grey-0)',
    '--epods--box-shadow-first-bottom': '0px 1px 2px rgba(94, 124, 143, 0.4)',
    '--epods--box-shadow-first-top': '0px -1px 2px rgba(94, 124, 143, 0.4)',
    '--epods--box-shadow-first-right': '1px 0px 2px rgba(94, 124, 143, 0.4)',
    '--epods--box-shadow-first-left': '-1px 0px 2px rgba(94, 124, 143, 0.4)',
    '--epods--box-shadow-second-bottom': '0px 2px 4px rgba(94, 124, 143, 0.15)',
    '--epods--box-shadow-second-top': '0px -2px 4px rgba(94, 124, 143, 0.15)',
    '--epods--box-shadow-second-right': '2px 0px 4px rgba(94, 124, 143, 0.15)',
    '--epods--box-shadow-second-left': '-2px 0px 4px rgba(94, 124, 143, 0.15)',
    '--epods--box-shadow-third-bottom': '0px 4px 8px rgba(94, 124, 143, 0.3)',
    '--epods--box-shadow-third-top': '0px -4px 8px rgba(94, 124, 143, 0.3)',
    '--epods--box-shadow-third-right': '4px 0px 8px rgba(94, 124, 143, 0.3)',
    '--epods--box-shadow-third-left': '-4px 0px 8px rgba(94, 124, 143, 0.3)',
    '--epods--box-shadow-forth-bottom': '0px 8px 16px rgba(69, 90, 100, 0.3)',
    '--epods--box-shadow-forth-top': '0px -8px 16px rgba(69, 90, 100, 0.3)',
    '--epods--box-shadow-forth-right': '8px 0px 16px rgba(69, 90, 100, 0.3)',
    '--epods--box-shadow-forth-left': '-8px 0px 16px rgba(69, 90, 100, 0.3)',
    '--epods--box-shadow-fifth-bottom': '0px 16px 32px rgba(69, 90, 100, 0.3)',
    '--epods--box-shadow-fifth-top': '0px -16px 32px rgba(69, 90, 100, 0.3)',
    '--epods--box-shadow-fifth-right': '16px 0px 32px rgba(69, 90, 100, 0.3)',
    '--epods--box-shadow-fifth-left': '-16px 0px 32px rgba(69, 90, 100, 0.3)',
  },
  signal: {
    '--epods--color-signal-success-bg': 'var(--epods--color-lightgreen-50)',
    '--epods--color-signal-success-border': 'var(--epods--color-lightgreen-800)',
    '--epods--color-signal-success-text': 'var(--epods--color-lightgreen-900)',
    '--epods--color-signal-success-icon': 'var(--epods--color-lightgreen-900)',
    '--epods--color-signal-warning-bg': 'var(--epods--color-orange-50)',
    '--epods--color-signal-warning-border': 'var(--epods--color-orange-800)',
    '--epods--color-signal-warning-text': 'var(--epods--color-orange-900)',
    '--epods--color-signal-warning-icon': 'var(--epods--color-orange-900)',
    '--epods--color-signal-error-bg': 'var(--epods--color-deeporange-50)',
    '--epods--color-signal-error-border': 'var(--epods--color-deeporange-800)',
    '--epods--color-signal-error-text': 'var(--epods--color-deeporange-900)',
    '--epods--color-signal-error-icon': 'var(--epods--color-deeporange-900)',
    '--epods--color-signal-info-bg': 'var(--epods--color-blue-50)',
    '--epods--color-signal-info-border': 'var(--epods--color-blue-800)',
    '--epods--color-signal-info-text': 'var(--epods--color-blue-900)',
    '--epods--color-signal-info-icon': 'var(--epods--color-blue-900)',
    '--epods--color-signal-neutral-border': 'var(--epods--color-border)',
  },
  button: {
    '--epods--color-text-button': 'var(--epods--color-grey-0)',
    '--epods--color-text-button-secondary': 'var(--epods--color-bluegrey-600)',
    '--epods--color-text-button-secondary-hover': 'var(--epods--color-bluegrey-700); // NE',
    '--epods--color-text-button-secondary-active': 'var(--epods--color-bluegrey-800)',
    '--epods--color-text-button-secondary-disabled': 'var(--epods--color-bluegrey-200)',
    '--epods--color-text-button-tertiary': 'var(--epods--color-bluegrey-600)',
    '--epods--color-text-button-tertiary-hover': 'var(--epods--color-bluegrey-600)',
    '--epods--color-text-button-tertiary-active': 'var(--epods--color-bluegrey-700)',
    '--epods--color-text-button-tertiary-disabled': 'var(--epods--color-bluegrey-200)',
    '--epods--color-text-button-toggle': 'var(--epods--color-bluegrey-700)',
    '--epods--color-text-button-toggle-hover': 'var(--epods--color-bluegrey-700)',
    '--epods--color-text-button-toggle-active': 'var(--epods--color-blue-a-700)',
    '--epods--color-text-button-toggle-disabled': 'var(--epods--color-bluegrey-200)',
  },
  badge: {
    '--epods--color-bg-badge-red': 'var(--epods--color-red-900)',
    '--epods--color-bg-badge-grey': 'var(--epods--color-bluegrey-50)',
    '--epods--color-bg-badge-green': 'var(--epods--color-lightgreen-900)',
    '--epods--color-bg-badge-blue': 'var(--epods--color-blue-a-700)',
    '--epods--color-bg-badge-red-disabled': 'var(--epods--color-red-100)',
    '--epods--color-bg-badge-grey-disabled': 'var(--epods--color-grey-100)',
    '--epods--color-bg-badge-green-disabled': 'var(--epods--color-lightgreen-100)',
    '--epods--color-bg-badge-blue-disabled': 'var(--epods--color-blue-100)',
    '--epods--color-text-badge-red': 'var(--epods--color-grey-0)',
    '--epods--color-text-badge-grey': 'var(--epods--color-bluegrey-600)',
    '--epods--color-text-badge-green': 'var(--epods--color-grey-0)',
    '--epods--color-text-badge-blue': 'var(--epods--color-grey-0)',
    '--epods--color-text-badge-red-disabled': 'var(--epods--color-grey-0)',
    '--epods--color-text-badge-grey-disabled': 'var(--epods--color-bluegrey-200)',
    '--epods--color-text-badge-green-disabled': 'var(--epods--color-grey-0)',
    '--epods--color-text-badge-blue-disabled': 'var(--epods--color-grey-0)',
    '--epods--color-border-badge-red': 'var(--epods--color-grey-0)',
    '--epods--color-border-badge-grey': 'var(--epods--color-bluegrey-500)',
    '--epods--color-border-badge-green': 'var(--epods--color-grey-0)',
    '--epods--color-border-badge-blue': 'var(--epods--color-grey-0)',
    '--epods--color-border-badge-red-disabled': 'var(--epods--color-grey-0)',
    '--epods--color-border-badge-grey-disabled': 'var(--epods--color-bluegrey-100)',
    '--epods--color-border-badge-green-disabled': 'var(--epods--color-grey-0)',
    '--epods--color-border-badge-blue-disabled': 'var(--epods--color-grey-0)',
  },
  skeleton: {
    '--epods--skeleton-background':
      'linear-gradient(99deg, var(--epods--color-grey-100) 0%, var(--epods--color-grey-200) 100%)',
    '--epods--skeleton-background-animation': 'var(--epods--color-grey-200)',
    '--epods--skeleton-background-animation-stripe': 'var(--epods--color-grey-100)',
  },
  link: {
    '--epods--color-btn-link-hover': 'var(--epods--color-blue-800)',
    '--epods--color-btn-link-active': 'var(--epods--color-blue-900)',
    '--epods--color-btn-link-disabled': 'var(--epods--color-blue-200)',
    '--epods--color-link-text': 'var(--epods--color-blue-800)',
    '--epods--color-link-text-hover': 'var(--epods--color-blue-800)',
    '--epods--color-link-text-active': 'var(--epods--color-blue-900)',
    '--epods--color-link-text-visited': 'var(--epods--color-deeppurple-400)',
    '--epods--color-link-text-disabled': 'var(--epods--color-blue-200)',
  },
  tab: {
    '--epods--color-text-tab': 'var(--epods--color-bluegrey-600)',
    '--epods--color-text-tab-hover': 'var(--epods--color-bluegrey-900)',
    '--epods--color-text-tab-disabled': 'var(--epods--color-grey-500)',
  },
  tag: {
    '--epods--color-bg-tag-indigo': 'var(--epods--color-indigo-50)',
    '--epods--color-bg-tag-cyan': 'var(--epods--color-cyan-50)',
    '--epods--color-bg-tag-bluegrey': 'var(--epods--color-bluegrey-50)',
    '--epods--color-bg-tag-outline': 'var(--epods--color-grey-0)',
    '--epods--color-bg-tag-indigo-hover': 'var(--epods--color-indigo-100)',
    '--epods--color-bg-tag-cyan-hover': 'var(--epods--color-cyan-100)',
    '--epods--color-bg-tag-bluegrey-hover': 'var(--epods--color-bluegrey-100)',
    '--epods--color-bg-tag-outline-hover': 'var(--epods--color-bluegrey-50)',
    '--epods--color-bg-tag-indigo-active': 'var(--epods--color-indigo-200)',
    '--epods--color-bg-tag-cyan-active': 'var(--epods--color-cyan-200)',
    '--epods--color-bg-tag-bluegrey-active': 'var(--epods--color-bluegrey-200)',
    '--epods--color-bg-tag-outline-active': 'var(--epods--color-bluegrey-100)',
    '--epods--color-bg-tag-disabled': 'var(--epods--color-grey-0)',
    '--epods--color-bg-tag-outline-disabled': 'var(--epods--color-grey-0)',
    '--epods--color-text-tag': 'var(--epods--color-bluegrey-800)',
    '--epods--color-text-tag-outline': 'var(--epods--color-grey-950)',
    '--epods--color-text-tag-disabled': 'var(--epods--color-bluegrey-200)',
    '--epods--color-text-tag-outline-disabled': 'var(--epods--color-grey-600)',
    '--epods--color-border-tag': 'var(--epods--color-grey-0)',
    '--epods--color-border-tag-outline': 'var(--epods--color-grey-950)',
    '--epods--color-border-tag-disabled': 'var(--epods--color-grey-0)',
    '--epods--color-border-tag-outline-disabled': 'var(--epods--color-grey-600)',
  },
  spinner: {
    '--epods--color-bg-spinner': 'var(--epods--color-bg-primary)',
    '--epods--color-bg-spinner-warning': 'var(--epods--color-signal-warning-icon)',
    '--epods--color-bg-spinner-validated': 'var(--epods--color-signal-success-icon)',
    '--epods--color-bg-spinner-error': 'var(--epods--color-signal-error-icon)',
    '--epods--color-bg-spinner-track': 'var(--epods--color-grey-200)',
    '--epods--color-bg-spinner-track-warning': 'var(--epods--color-signal-warning-bg)',
    '--epods--color-bg-spinner-track-validated': 'var(--epods--color-signal-success-bg)',
    '--epods--color-bg-spinner-track-error': 'var(--epods--color-signal-error-bg)',
  },
  toggle: {
    '--epods--color-bg-toggle-off': 'var(--epods--color-grey-600)',
    '--epods--color-bg-toggle-off-hover': 'var(--epods--color-grey-500)',
    '--epods--color-bg-toggle-off-disabled': 'var(--epods--color-grey-300)',
    '--epods--color-bg-toggle-error': 'var(--epods--color-deeporange-700)',
    '--epods--color-bg-toggle-error-hover': 'var(--epods--color-deeporange-600)',
  },
  other: {
    '--epods--color-bg-scroll': 'var(--epods--color-grey-400)',
    '--epods--closebutton-size': '24px',
  },
};

export const _variablesState = (dVariables: any) => {
  //console.log("variaaaaableeeess ::", dVariables["--epods--color-text-primary"]);
  //return {};
  return {
    '--epods--color-text-primary':
      dVariables['--epods--color-text-primary'] && dVariables['--epods--color-text-primary'][0].id,
    '--epods--color-text-secondary':
      dVariables['--epods--color-text-secondary'] && dVariables['--epods--color-text-secondary'][0].id,
    '--epods--color-text-disabled':
      dVariables['--epods--color-text-disabled'] && dVariables['--epods--color-text-disabled'][0].id,
    '--epods--color-text-primary-action':
      dVariables['--epods--color-text-primary-action'] && dVariables['--epods--color-text-primary-action'][0].id,
    '--epods--color-text-inverted':
      dVariables['--epods--color-text-inverted'] && dVariables['--epods--color-text-inverted'][0].id,
    '--epods--color-text-ds-blue':
      dVariables['--epods--color-text-ds-blue'] && dVariables['--epods--color-text-ds-blue'][0].id,
    '--epods--color-text-ds-dark':
      dVariables['--epods--color-text-ds-dark'] && dVariables['--epods--color-text-ds-dark'][0].id,
    '--epods--color-border': dVariables['--epods--color-border'] && dVariables['--epods--color-border'][0].id,
    '--epods--color-border-light':
      dVariables['--epods--color-border-light'] && dVariables['--epods--color-border-light'][0].id,
    '--epods--color-border-active':
      dVariables['--epods--color-border-active'] && dVariables['--epods--color-border-active'][0].id,
    '--epods--color-border-bg': dVariables['--epods--color-border-bg'] && dVariables['--epods--color-border-bg'][0].id,
    '--epods--color-border-focus':
      dVariables['--epods--color-border-focus'] && dVariables['--epods--color-border-focus'][0].id,
    '--epods--color-bg-canvas': dVariables['--epods--color-bg-canvas'] && dVariables['--epods--color-bg-canvas'][0].id,
    '--epods--color-bg': dVariables['--epods--color-bg'] && dVariables['--epods--color-bg'][0].id,
    '--epods--color-bg-light': dVariables['--epods--color-bg-light'] && dVariables['--epods--color-bg-light'][0].id,
    '--epods--color-bg-transparent':
      dVariables['--epods--color-bg-transparent'] && dVariables['--epods--color-bg-transparent'][0].id,
    '--epods--color-bg-first-elevation':
      dVariables['--epods--color-bg-first-elevation'] && dVariables['--epods--color-bg-first-elevation'][0].id,
    '--epods--color-bg-second-elevation':
      dVariables['--epods--color-bg-second-elevation'] && dVariables['--epods--color-bg-second-elevation'][0].id,
    '--epods--color-bg-third-elevation':
      dVariables['--epods--color-bg-third-elevation'] && dVariables['--epods--color-bg-third-elevation'][0].id,
    '--epods--color-bg-forth-elevation':
      dVariables['--epods--color-bg-forth-elevation'] && dVariables['--epods--color-bg-forth-elevation'][0].id,
    '--epods--color-bg-fifth-elevation':
      dVariables['--epods--color-bg-fifth-elevation'] && dVariables['--epods--color-bg-fifth-elevation'][0].id,
    '--epods--color-bg-primary':
      dVariables['--epods--color-bg-primary'] && dVariables['--epods--color-bg-primary'][0].id,
    '--epods--color-bg-secondary':
      dVariables['--epods--color-bg-secondary'] && dVariables['--epods--color-bg-secondary'][0].id,
    '--epods--color-bg-tertiary':
      dVariables['--epods--color-bg-tertiary'] && dVariables['--epods--color-bg-tertiary'][0].id,
    '--epods--color-bg-toggle': dVariables['--epods--color-bg-toggle'] && dVariables['--epods--color-bg-toggle'][0].id,
    '--epods--color-bg-heading':
      dVariables['--epods--color-bg-heading'] && dVariables['--epods--color-bg-heading'][0].id,
    '--epods--color-bg-inactive':
      dVariables['--epods--color-bg-inactive'] && dVariables['--epods--color-bg-inactive'][0].id,
    '--epods--color-bg-inactive-boxes':
      dVariables['--epods--color-bg-inactive-boxes'] && dVariables['--epods--color-bg-inactive-boxes'][0].id,
    '--epods--color-bg-overlays':
      dVariables['--epods--color-bg-overlays'] && dVariables['--epods--color-bg-overlays'][0].id,
    '--epods--color-bg-visited':
      dVariables['--epods--color-bg-visited'] && dVariables['--epods--color-bg-visited'][0].id,
    '--epods--color-bg-input': dVariables['--epods--color-bg-input'] && dVariables['--epods--color-bg-input'][0].id,
    '--epods--color-bg-input-readonly':
      dVariables['--epods--color-bg-input-readonly'] && dVariables['--epods--color-bg-input-readonly'][0].id,
    '--epods--color-bg-backdrop':
      dVariables['--epods--color-bg-backdrop'] && dVariables['--epods--color-bg-backdrop'][0].id,
    '--epods--color-bg-info': dVariables['--epods--color-bg-info'] && dVariables['--epods--color-bg-info'][0].id,
    '--epods--color-bg-ds': dVariables['--epods--color-bg-ds'] && dVariables['--epods--color-bg-ds'][0].id,
    '--epods--color-bg-autofill':
      dVariables['--epods--color-bg-autofill'] && dVariables['--epods--color-bg-autofill'][0].id,
    '--epods--color-bg-hover': dVariables['--epods--color-bg-hover'] && dVariables['--epods--color-bg-hover'][0].id,
    '--epods--color-bg-primary-hover':
      dVariables['--epods--color-bg-primary-hover'] && dVariables['--epods--color-bg-primary-hover'][0].id,
    '--epods--color-bg-secondary-hover':
      dVariables['--epods--color-bg-secondary-hover'] && dVariables['--epods--color-bg-secondary-hover'][0].id,
    '--epods--color-bg-tertiary-hover':
      dVariables['--epods--color-bg-tertiary-hover'] && dVariables['--epods--color-bg-tertiary-hover'][0].id,
    '--epods--color-bg-toggle-hover':
      dVariables['--epods--color-bg-toggle-hover'] && dVariables['--epods--color-bg-toggle-hover'][0].id,
    '--epods--color-bg-heading-hover':
      dVariables['--epods--color-bg-heading-hover'] && dVariables['--epods--color-bg-heading-hover'][0].id,
    '--epods--color-bg-inactive-boxes-hover':
      dVariables['--epods--color-bg-inactive-boxes-hover'] &&
      dVariables['--epods--color-bg-inactive-boxes-hover'][0].id,
    '--epods--color-bg-active': dVariables['--epods--color-bg-active'] && dVariables['--epods--color-bg-active'][0].id,
    '--epods--color-bg-primary-active':
      dVariables['--epods--color-bg-primary-active'] && dVariables['--epods--color-bg-primary-active'][0].id,
    '--epods--color-bg-secondary-active':
      dVariables['--epods--color-bg-secondary-active'] && dVariables['--epods--color-bg-secondary-active'][0].id,
    '--epods--color-bg-tertiary-active':
      dVariables['--epods--color-bg-tertiary-active'] && dVariables['--epods--color-bg-tertiary-active'][0].id,
    '--epods--color-bg-toggle-active':
      dVariables['--epods--color-bg-toggle-active'] && dVariables['--epods--color-bg-toggle-active'][0].id,
    '--epods--color-bg-highlight-active':
      dVariables['--epods--color-bg-highlight-active'] && dVariables['--epods--color-bg-highlight-active'][0].id,
    '--epods--color-bg-primary-disabled':
      dVariables['--epods--color-bg-primary-disabled'] && dVariables['--epods--color-bg-primary-disabled'][0].id,
    '--epods--color-bg-secondary-disabled':
      dVariables['--epods--color-bg-secondary-disabled'] && dVariables['--epods--color-bg-secondary-disabled'][0].id,
    '--epods--color-bg-tertiary-disabled':
      dVariables['--epods--color-bg-tertiary-disabled'] && dVariables['--epods--color-bg-tertiary-disabled'][0].id,
    '--epods--color-bg-toggle-disabled':
      dVariables['--epods--color-bg-toggle-disabled'] && dVariables['--epods--color-bg-toggle-disabled'][0].id,
    '--epods--color-bg-inactive-boxes-disabled':
      dVariables['--epods--color-bg-inactive-boxes-disabled'] &&
      dVariables['--epods--color-bg-inactive-boxes-disabled'][0].id,
    '--epods--color-signal-success-bg':
      dVariables['--epods--color-signal-success-bg'] && dVariables['--epods--color-signal-success-bg'][0].id,
    '--epods--color-signal-success-border':
      dVariables['--epods--color-signal-success-border'] && dVariables['--epods--color-signal-success-border'][0].id,
    '--epods--color-signal-success-text':
      dVariables['--epods--color-signal-success-text'] && dVariables['--epods--color-signal-success-text'][0].id,
    '--epods--color-signal-success-icon':
      dVariables['--epods--color-signal-success-icon'] && dVariables['--epods--color-signal-success-icon'][0].id,
    '--epods--color-signal-warning-bg':
      dVariables['--epods--color-signal-warning-bg'] && dVariables['--epods--color-signal-warning-bg'][0].id,
    '--epods--color-signal-warning-border':
      dVariables['--epods--color-signal-warning-border'] && dVariables['--epods--color-signal-warning-border'][0].id,
    '--epods--color-signal-warning-text':
      dVariables['--epods--color-signal-warning-text'] && dVariables['--epods--color-signal-warning-text'][0].id,
    '--epods--color-signal-warning-icon':
      dVariables['--epods--color-signal-warning-icon'] && dVariables['--epods--color-signal-warning-icon'][0].id,
    '--epods--color-signal-error-bg':
      dVariables['--epods--color-signal-error-bg'] && dVariables['--epods--color-signal-error-bg'][0].id,
    '--epods--color-signal-error-border':
      dVariables['--epods--color-signal-error-border'] && dVariables['--epods--color-signal-error-border'][0].id,
    '--epods--color-signal-error-text':
      dVariables['--epods--color-signal-error-text'] && dVariables['--epods--color-signal-error-text'][0].id,
    '--epods--color-signal-error-icon':
      dVariables['--epods--color-signal-error-icon'] && dVariables['--epods--color-signal-error-icon'][0].id,
    '--epods--color-signal-info-bg':
      dVariables['--epods--color-signal-info-bg'] && dVariables['--epods--color-signal-info-bg'][0].id,
    '--epods--color-signal-info-border':
      dVariables['--epods--color-signal-info-border'] && dVariables['--epods--color-signal-info-border'][0].id,
    '--epods--color-signal-info-text':
      dVariables['--epods--color-signal-info-text'] && dVariables['--epods--color-signal-info-text'][0].id,
    '--epods--color-signal-info-icon':
      dVariables['--epods--color-signal-info-icon'] && dVariables['--epods--color-signal-info-icon'][0].id,
    '--epods--color-signal-neutral-border':
      dVariables['--epods--color-signal-neutral-border'] && dVariables['--epods--color-signal-neutral-border'][0].id,
    '--epods--color-text-button':
      dVariables['--epods--color-text-button'] && dVariables['--epods--color-text-button'][0].id,
    '--epods--color-text-button-secondary':
      dVariables['--epods--color-text-button-secondary'] && dVariables['--epods--color-text-button-secondary'][0].id,
    '--epods--color-text-button-secondary-hover':
      dVariables['--epods--color-text-button-secondary-hover'] &&
      dVariables['--epods--color-text-button-secondary-hover'][0].id,
    '--epods--color-text-button-secondary-active':
      dVariables['--epods--color-text-button-secondary-active'] &&
      dVariables['--epods--color-text-button-secondary-active'][0].id,
    '--epods--color-text-button-secondary-disabled':
      dVariables['--epods--color-text-button-secondary-disabled'] &&
      dVariables['--epods--color-text-button-secondary-disabled'][0].id,
    '--epods--color-text-button-tertiary':
      dVariables['--epods--color-text-button-tertiary'] && dVariables['--epods--color-text-button-tertiary'][0].id,
    '--epods--color-text-button-tertiary-hover':
      dVariables['--epods--color-text-button-tertiary-hover'] &&
      dVariables['--epods--color-text-button-tertiary-hover'][0].id,
    '--epods--color-text-button-tertiary-active':
      dVariables['--epods--color-text-button-tertiary-active'] &&
      dVariables['--epods--color-text-button-tertiary-active'][0].id,
    '--epods--color-text-button-tertiary-disabled':
      dVariables['--epods--color-text-button-tertiary-disabled'] &&
      dVariables['--epods--color-text-button-tertiary-disabled'][0].id,
    '--epods--color-text-button-toggle':
      dVariables['--epods--color-text-button-toggle'] && dVariables['--epods--color-text-button-toggle'][0].id,
    '--epods--color-text-button-toggle-hover':
      dVariables['--epods--color-text-button-toggle-hover'] &&
      dVariables['--epods--color-text-button-toggle-hover'][0].id,
    '--epods--color-text-button-toggle-active':
      dVariables['--epods--color-text-button-toggle-active'] &&
      dVariables['--epods--color-text-button-toggle-active'][0].id,
    '--epods--color-text-button-toggle-disabled':
      dVariables['--epods--color-text-button-toggle-disabled'] &&
      dVariables['--epods--color-text-button-toggle-disabled'][0].id,
    '--epods--color-bg-badge-red':
      dVariables['--epods--color-bg-badge-red'] && dVariables['--epods--color-bg-badge-red'][0].id,
    '--epods--color-bg-badge-grey':
      dVariables['--epods--color-bg-badge-grey'] && dVariables['--epods--color-bg-badge-grey'][0].id,
    '--epods--color-bg-badge-green':
      dVariables['--epods--color-bg-badge-green'] && dVariables['--epods--color-bg-badge-green'][0].id,
    '--epods--color-bg-badge-blue':
      dVariables['--epods--color-bg-badge-blue'] && dVariables['--epods--color-bg-badge-blue'][0].id,
    '--epods--color-bg-badge-red-disabled':
      dVariables['--epods--color-bg-badge-red-disabled'] && dVariables['--epods--color-bg-badge-red-disabled'][0].id,
    '--epods--color-bg-badge-grey-disabled':
      dVariables['--epods--color-bg-badge-grey-disabled'] && dVariables['--epods--color-bg-badge-grey-disabled'][0].id,
    '--epods--color-bg-badge-green-disabled':
      dVariables['--epods--color-bg-badge-green-disabled'] &&
      dVariables['--epods--color-bg-badge-green-disabled'][0].id,
    '--epods--color-bg-badge-blue-disabled':
      dVariables['--epods--color-bg-badge-blue-disabled'] && dVariables['--epods--color-bg-badge-blue-disabled'][0].id,
    '--epods--color-text-badge-red':
      dVariables['--epods--color-text-badge-red'] && dVariables['--epods--color-text-badge-red'][0].id,
    '--epods--color-text-badge-grey':
      dVariables['--epods--color-text-badge-grey'] && dVariables['--epods--color-text-badge-grey'][0].id,
    '--epods--color-text-badge-green':
      dVariables['--epods--color-text-badge-green'] && dVariables['--epods--color-text-badge-green'][0].id,
    '--epods--color-text-badge-blue':
      dVariables['--epods--color-text-badge-blue'] && dVariables['--epods--color-text-badge-blue'][0].id,
    '--epods--color-text-badge-red-disabled':
      dVariables['--epods--color-text-badge-red-disabled'] &&
      dVariables['--epods--color-text-badge-red-disabled'][0].id,
    '--epods--color-text-badge-grey-disabled':
      dVariables['--epods--color-text-badge-grey-disabled'] &&
      dVariables['--epods--color-text-badge-grey-disabled'][0].id,
    '--epods--color-text-badge-green-disabled':
      dVariables['--epods--color-text-badge-green-disabled'] &&
      dVariables['--epods--color-text-badge-green-disabled'][0].id,
    '--epods--color-text-badge-blue-disabled':
      dVariables['--epods--color-text-badge-blue-disabled'] &&
      dVariables['--epods--color-text-badge-blue-disabled'][0].id,
    '--epods--color-border-badge-red':
      dVariables['--epods--color-border-badge-red'] && dVariables['--epods--color-border-badge-red'][0].id,
    '--epods--color-border-badge-grey':
      dVariables['--epods--color-border-badge-grey'] && dVariables['--epods--color-border-badge-grey'][0].id,
    '--epods--color-border-badge-green':
      dVariables['--epods--color-border-badge-green'] && dVariables['--epods--color-border-badge-green'][0].id,
    '--epods--color-border-badge-blue':
      dVariables['--epods--color-border-badge-blue'] && dVariables['--epods--color-border-badge-blue'][0].id,
    '--epods--color-border-badge-red-disabled':
      dVariables['--epods--color-border-badge-red-disabled'] &&
      dVariables['--epods--color-border-badge-red-disabled'][0].id,
    '--epods--color-border-badge-grey-disabled':
      dVariables['--epods--color-border-badge-grey-disabled'] &&
      dVariables['--epods--color-border-badge-grey-disabled'][0].id,
    '--epods--color-border-badge-green-disabled':
      dVariables['--epods--color-border-badge-green-disabled'] &&
      dVariables['--epods--color-border-badge-green-disabled'][0].id,
    '--epods--color-border-badge-blue-disabled':
      dVariables['--epods--color-border-badge-blue-disabled'] &&
      dVariables['--epods--color-border-badge-blue-disabled'][0].id,
    '--epods--skeleton-background':
      dVariables['--epods--skeleton-background'] && dVariables['--epods--skeleton-background'][0].id,
    '--epods--skeleton-background-animation':
      dVariables['--epods--skeleton-background-animation'] &&
      dVariables['--epods--skeleton-background-animation'][0].id,
    '--epods--skeleton-background-animation-stripe':
      dVariables['--epods--skeleton-background-animation-stripe'] &&
      dVariables['--epods--skeleton-background-animation-stripe'][0].id,
    '--epods--color-btn-link-hover':
      dVariables['--epods--color-btn-link-hover'] && dVariables['--epods--color-btn-link-hover'][0].id,
    '--epods--color-btn-link-active':
      dVariables['--epods--color-btn-link-active'] && dVariables['--epods--color-btn-link-active'][0].id,
    '--epods--color-btn-link-disabled':
      dVariables['--epods--color-btn-link-disabled'] && dVariables['--epods--color-btn-link-disabled'][0].id,
    '--epods--color-link-text': dVariables['--epods--color-link-text'] && dVariables['--epods--color-link-text'][0].id,
    '--epods--color-link-text-hover':
      dVariables['--epods--color-link-text-hover'] && dVariables['--epods--color-link-text-hover'][0].id,
    '--epods--color-link-text-active':
      dVariables['--epods--color-link-text-active'] && dVariables['--epods--color-link-text-active'][0].id,
    '--epods--color-link-text-visited':
      dVariables['--epods--color-link-text-visited'] && dVariables['--epods--color-link-text-visited'][0].id,
    '--epods--color-link-text-disabled':
      dVariables['--epods--color-link-text-disabled'] && dVariables['--epods--color-link-text-disabled'][0].id,
    '--epods--color-text-tab': dVariables['--epods--color-text-tab'] && dVariables['--epods--color-text-tab'][0].id,
    '--epods--color-text-tab-hover':
      dVariables['--epods--color-text-tab-hover'] && dVariables['--epods--color-text-tab-hover'][0].id,
    '--epods--color-text-tab-disabled':
      dVariables['--epods--color-text-tab-disabled'] && dVariables['--epods--color-text-tab-disabled'][0].id,
    '--epods--color-bg-tag-indigo':
      dVariables['--epods--color-bg-tag-indigo'] && dVariables['--epods--color-bg-tag-indigo'][0].id,
    '--epods--color-bg-tag-cyan':
      dVariables['--epods--color-bg-tag-cyan'] && dVariables['--epods--color-bg-tag-cyan'][0].id,
    '--epods--color-bg-tag-bluegrey':
      dVariables['--epods--color-bg-tag-bluegrey'] && dVariables['--epods--color-bg-tag-bluegrey'][0].id,
    '--epods--color-bg-tag-outline':
      dVariables['--epods--color-bg-tag-outline'] && dVariables['--epods--color-bg-tag-outline'][0].id,
    '--epods--color-bg-tag-indigo-hover':
      dVariables['--epods--color-bg-tag-indigo-hover'] && dVariables['--epods--color-bg-tag-indigo-hover'][0].id,
    '--epods--color-bg-tag-cyan-hover':
      dVariables['--epods--color-bg-tag-cyan-hover'] && dVariables['--epods--color-bg-tag-cyan-hover'][0].id,
    '--epods--color-bg-tag-bluegrey-hover':
      dVariables['--epods--color-bg-tag-bluegrey-hover'] && dVariables['--epods--color-bg-tag-bluegrey-hover'][0].id,
    '--epods--color-bg-tag-outline-hover':
      dVariables['--epods--color-bg-tag-outline-hover'] && dVariables['--epods--color-bg-tag-outline-hover'][0].id,
    '--epods--color-bg-tag-indigo-active':
      dVariables['--epods--color-bg-tag-indigo-active'] && dVariables['--epods--color-bg-tag-indigo-active'][0].id,
    '--epods--color-bg-tag-cyan-active':
      dVariables['--epods--color-bg-tag-cyan-active'] && dVariables['--epods--color-bg-tag-cyan-active'][0].id,
    '--epods--color-bg-tag-bluegrey-active':
      dVariables['--epods--color-bg-tag-bluegrey-active'] && dVariables['--epods--color-bg-tag-bluegrey-active'][0].id,
    '--epods--color-bg-tag-outline-active':
      dVariables['--epods--color-bg-tag-outline-active'] && dVariables['--epods--color-bg-tag-outline-active'][0].id,
    '--epods--color-bg-tag-disabled':
      dVariables['--epods--color-bg-tag-disabled'] && dVariables['--epods--color-bg-tag-disabled'][0].id,
    '--epods--color-bg-tag-outline-disabled':
      dVariables['--epods--color-bg-tag-outline-disabled'] &&
      dVariables['--epods--color-bg-tag-outline-disabled'][0].id,
    '--epods--color-text-tag': dVariables['--epods--color-text-tag'] && dVariables['--epods--color-text-tag'][0].id,
    '--epods--color-text-tag-outline':
      dVariables['--epods--color-text-tag-outline'] && dVariables['--epods--color-text-tag-outline'][0].id,
    '--epods--color-text-tag-disabled':
      dVariables['--epods--color-text-tag-disabled'] && dVariables['--epods--color-text-tag-disabled'][0].id,
    '--epods--color-text-tag-outline-disabled':
      dVariables['--epods--color-text-tag-outline-disabled'] &&
      dVariables['--epods--color-text-tag-outline-disabled'][0].id,
    '--epods--color-border-tag':
      dVariables['--epods--color-border-tag'] && dVariables['--epods--color-border-tag'][0].id,
    '--epods--color-border-tag-outline':
      dVariables['--epods--color-border-tag-outline'] && dVariables['--epods--color-border-tag-outline'][0].id,
    '--epods--color-border-tag-disabled':
      dVariables['--epods--color-border-tag-disabled'] && dVariables['--epods--color-border-tag-disabled'][0].id,
    '--epods--color-border-tag-outline-disabled':
      dVariables['--epods--color-border-tag-outline-disabled'] &&
      dVariables['--epods--color-border-tag-outline-disabled'][0].id,
    '--epods--color-bg-spinner':
      dVariables['--epods--color-bg-spinner'] && dVariables['--epods--color-bg-spinner'][0].id,
    '--epods--color-bg-spinner-warning':
      dVariables['--epods--color-bg-spinner-warning'] && dVariables['--epods--color-bg-spinner-warning'][0].id,
    '--epods--color-bg-spinner-validated':
      dVariables['--epods--color-bg-spinner-validated'] && dVariables['--epods--color-bg-spinner-validated'][0].id,
    '--epods--color-bg-spinner-error':
      dVariables['--epods--color-bg-spinner-error'] && dVariables['--epods--color-bg-spinner-error'][0].id,
    '--epods--color-bg-spinner-track':
      dVariables['--epods--color-bg-spinner-track'] && dVariables['--epods--color-bg-spinner-track'][0].id,
    '--epods--color-bg-spinner-track-warning':
      dVariables['--epods--color-bg-spinner-track-warning'] &&
      dVariables['--epods--color-bg-spinner-track-warning'][0].id,
    '--epods--color-bg-spinner-track-validated':
      dVariables['--epods--color-bg-spinner-track-validated'] &&
      dVariables['--epods--color-bg-spinner-track-validated'][0].id,
    '--epods--color-bg-spinner-track-error':
      dVariables['--epods--color-bg-spinner-track-error'] && dVariables['--epods--color-bg-spinner-track-error'][0].id,
    '--epods--color-bg-toggle-off':
      dVariables['--epods--color-bg-toggle-off'] && dVariables['--epods--color-bg-toggle-off'][0].id,
    '--epods--color-bg-toggle-off-hover':
      dVariables['--epods--color-bg-toggle-off-hover'] && dVariables['--epods--color-bg-toggle-off-hover'][0].id,
    '--epods--color-bg-toggle-off-disabled':
      dVariables['--epods--color-bg-toggle-off-disabled'] && dVariables['--epods--color-bg-toggle-off-disabled'][0].id,
    '--epods--color-bg-toggle-error':
      dVariables['--epods--color-bg-toggle-error'] && dVariables['--epods--color-bg-toggle-error'][0].id,
    '--epods--color-bg-toggle-error-hover':
      dVariables['--epods--color-bg-toggle-error-hover'] && dVariables['--epods--color-bg-toggle-error-hover'][0].id,
    '--epods--box-shadow-first-bottom':
      dVariables['--epods--box-shadow-first-bottom'] && dVariables['--epods--box-shadow-first-bottom'][0].id,
    '--epods--box-shadow-first-top':
      dVariables['--epods--box-shadow-first-top'] && dVariables['--epods--box-shadow-first-top'][0].id,
    '--epods--box-shadow-first-right':
      dVariables['--epods--box-shadow-first-right'] && dVariables['--epods--box-shadow-first-right'][0].id,
    '--epods--box-shadow-first-left':
      dVariables['--epods--box-shadow-first-left'] && dVariables['--epods--box-shadow-first-left'][0].id,
    '--epods--box-shadow-second-bottom':
      dVariables['--epods--box-shadow-second-bottom'] && dVariables['--epods--box-shadow-second-bottom'][0].id,
    '--epods--box-shadow-second-top':
      dVariables['--epods--box-shadow-second-top'] && dVariables['--epods--box-shadow-second-top'][0].id,
    '--epods--box-shadow-second-right':
      dVariables['--epods--box-shadow-second-right'] && dVariables['--epods--box-shadow-second-right'][0].id,
    '--epods--box-shadow-second-left':
      dVariables['--epods--box-shadow-second-left'] && dVariables['--epods--box-shadow-second-left'][0].id,
    '--epods--box-shadow-third-bottom':
      dVariables['--epods--box-shadow-third-bottom'] && dVariables['--epods--box-shadow-third-bottom'][0].id,
    '--epods--box-shadow-third-top':
      dVariables['--epods--box-shadow-third-top'] && dVariables['--epods--box-shadow-third-top'][0].id,
    '--epods--box-shadow-third-right':
      dVariables['--epods--box-shadow-third-right'] && dVariables['--epods--box-shadow-third-right'][0].id,
    '--epods--box-shadow-third-left':
      dVariables['--epods--box-shadow-third-left'] && dVariables['--epods--box-shadow-third-left'][0].id,
    '--epods--box-shadow-forth-bottom':
      dVariables['--epods--box-shadow-forth-bottom'] && dVariables['--epods--box-shadow-forth-bottom'][0].id,
    '--epods--box-shadow-forth-top':
      dVariables['--epods--box-shadow-forth-top'] && dVariables['--epods--box-shadow-forth-top'][0].id,
    '--epods--box-shadow-forth-right':
      dVariables['--epods--box-shadow-forth-right'] && dVariables['--epods--box-shadow-forth-right'][0].id,
    '--epods--box-shadow-forth-left':
      dVariables['--epods--box-shadow-forth-left'] && dVariables['--epods--box-shadow-forth-left'][0].id,
    '--epods--box-shadow-fifth-bottom':
      dVariables['--epods--box-shadow-fifth-bottom'] && dVariables['--epods--box-shadow-fifth-bottom'][0].id,
    '--epods--box-shadow-fifth-top':
      dVariables['--epods--box-shadow-fifth-top'] && dVariables['--epods--box-shadow-fifth-top'][0].id,
    '--epods--box-shadow-fifth-right':
      dVariables['--epods--box-shadow-fifth-right'] && dVariables['--epods--box-shadow-fifth-right'][0].id,
    '--epods--box-shadow-fifth-left':
      dVariables['--epods--box-shadow-fifth-left'] && dVariables['--epods--box-shadow-fifth-left'][0].id,
    '--epods--color-bg-scroll': dVariables['--epods--color-bg-scroll'] && dVariables['--epods--color-bg-scroll'][0].id,
    '--epods--closebutton-size':
      dVariables['--epods--closebutton-size'] && dVariables['--epods--closebutton-size'][0].id,
  };
};

export const beforeOptions = (color: string) => {
  return {
    marginRight: '8px',
    height: '16px',
    width: '16px',
    borderRadius: '4px',
    display: 'inline-block',
    backgroundColor: color,
    border: '1px solid var(--epods--color-border)',
  };
};

const _colorOptionsBySchema = {
  /*Red*/
  red: [
    { label: 'red-50', id: '#ffebee', before: <span style={beforeOptions('#ffebee')}></span> },
    { label: 'red-100', id: '#ffcdd2', before: <span style={beforeOptions('#ffcdd2')}></span> },
    { label: 'red-200', id: '#ef9a9a', before: <span style={beforeOptions('#ef9a9a')}></span> },
    { label: 'red-300', id: '#e57373', before: <span style={beforeOptions('#e57373')}></span> },
    { label: 'red-400', id: '#ef5350', before: <span style={beforeOptions('#ef5350')}></span> },
    { label: 'red-500', id: '#f44336', before: <span style={beforeOptions('#f44336')}></span> },
    { label: 'red-600', id: '#e53935', before: <span style={beforeOptions('#e53935')}></span> },
    { label: 'red-700', id: '#d32f2f', before: <span style={beforeOptions('#d32f2f')}></span> },
    { label: 'red-800', id: '#c62828', before: <span style={beforeOptions('#c62828')}></span> },
    { label: 'red-900', id: '#be0f05', before: <span style={beforeOptions('#be0f05')}></span> },
    { label: 'red-a-100', id: '#ff8a80', before: <span style={beforeOptions('#ff8a80')}></span> },
    { label: 'red-a-200', id: '#ff5252', before: <span style={beforeOptions('#ff5252')}></span> },
    { label: 'red-a-400', id: '#ff1744', before: <span style={beforeOptions('#ff1744')}></span> },
    { label: 'red-a-700', id: '#d50000', before: <span style={beforeOptions('#d50000')}></span> },
  ],
  /*Pink*/
  pink: [
    { label: 'pink-50', id: '#fce4ec', before: <span style={beforeOptions('#fce4ec')}></span> },
    { label: 'pink-100', id: '#f8bbd0', before: <span style={beforeOptions('#f8bbd0')}></span> },
    { label: 'pink-200', id: '#f48fb1', before: <span style={beforeOptions('#f48fb1')}></span> },
    { label: 'pink-300', id: '#f06292', before: <span style={beforeOptions('#f06292')}></span> },
    { label: 'pink-400', id: '#ec407a', before: <span style={beforeOptions('#ec407a')}></span> },
    { label: 'pink-500', id: '#e91e63', before: <span style={beforeOptions('#e91e63')}></span> },
    { label: 'pink-600', id: '#d81b60', before: <span style={beforeOptions('#d81b60')}></span> },
    { label: 'pink-700', id: '#c2185b', before: <span style={beforeOptions('#c2185b')}></span> },
    { label: 'pink-800', id: '#ad1457', before: <span style={beforeOptions('#ad1457')}></span> },
    { label: 'pink-900', id: '#880e4f', before: <span style={beforeOptions('#880e4f')}></span> },
    { label: 'pink-a-100', id: '#ff80ab', before: <span style={beforeOptions('#ff80ab')}></span> },
    { label: 'pink-a-200', id: '#ff4081', before: <span style={beforeOptions('#ff4081')}></span> },
    { label: 'pink-a-400', id: '#f50057', before: <span style={beforeOptions('#f50057')}></span> },
    { label: 'pink-a-700', id: '#c51162', before: <span style={beforeOptions('#c51162')}></span> },
  ],
  /*Purple*/
  purple: [
    { label: 'purple-50', id: '#f3e5f5', before: <span style={beforeOptions('#f3e5f5')}></span> },
    { label: 'purple-100', id: '#e1bee7', before: <span style={beforeOptions('#e1bee7')}></span> },
    { label: 'purple-200', id: '#ce93d8', before: <span style={beforeOptions('#ce93d8')}></span> },
    { label: 'purple-300', id: '#ba68c8', before: <span style={beforeOptions('#ba68c8')}></span> },
    { label: 'purple-400', id: '#ab47bc', before: <span style={beforeOptions('#ab47bc')}></span> },
    { label: 'purple-500', id: '#9c27b0', before: <span style={beforeOptions('#9c27b0')}></span> },
    { label: 'purple-600', id: '#8e24aa', before: <span style={beforeOptions('#8e24aa')}></span> },
    { label: 'purple-700', id: '#7b1fa2', before: <span style={beforeOptions('#7b1fa2')}></span> },
    { label: 'purple-800', id: '#6a1b9a', before: <span style={beforeOptions('#6a1b9a')}></span> },
    { label: 'purple-900', id: '#4a148c', before: <span style={beforeOptions('#4a148c')}></span> },
    { label: 'purple-a-100', id: '#ea80fc', before: <span style={beforeOptions('#ea80fc')}></span> },
    { label: 'purple-a-200', id: '#e040fb', before: <span style={beforeOptions('#e040fb')}></span> },
    { label: 'purple-a-400', id: '#d500f9', before: <span style={beforeOptions('#d500f9')}></span> },
    { label: 'purple-a-700', id: '#aa00ff', before: <span style={beforeOptions('#aa00ff')}></span> },
  ],
  /*DeepPurple*/
  deeppurple: [
    { label: 'deeppurple-50', id: '#ede7f6', before: <span style={beforeOptions('#ede7f6')}></span> },
    { label: 'deeppurple-100', id: '#d1c4e9', before: <span style={beforeOptions('#d1c4e9')}></span> },
    { label: 'deeppurple-200', id: '#b39ddb', before: <span style={beforeOptions('#b39ddb')}></span> },
    { label: 'deeppurple-300', id: '#9575cd', before: <span style={beforeOptions('#9575cd')}></span> },
    { label: 'deeppurple-400', id: '#7e57c2', before: <span style={beforeOptions('#7e57c2')}></span> },
    { label: 'deeppurple-500', id: '#673ab7', before: <span style={beforeOptions('#673ab7')}></span> },
    { label: 'deeppurple-600', id: '#5e35b1', before: <span style={beforeOptions('#5e35b1')}></span> },
    { label: 'deeppurple-700', id: '#512da8', before: <span style={beforeOptions('#512da8')}></span> },
    { label: 'deeppurple-800', id: '#4527a0', before: <span style={beforeOptions('#4527a0')}></span> },
    { label: 'deeppurple-900', id: '#311b92', before: <span style={beforeOptions('#311b92')}></span> },
    { label: 'deeppurple-a-100', id: '#b388ff', before: <span style={beforeOptions('#b388ff')}></span> },
    { label: 'deeppurple-a-200', id: '#7c4dff', before: <span style={beforeOptions('#7c4dff')}></span> },
    { label: 'deeppurple-a-400', id: '#651fff', before: <span style={beforeOptions('#651fff')}></span> },
    { label: 'deeppurple-a-700', id: '#6200ea', before: <span style={beforeOptions('#6200ea')}></span> },
  ],
  /*Indigo*/
  indigo: [
    { label: 'indigo-50', id: '#e8eaf6', before: <span style={beforeOptions('#e8eaf6')}></span> },
    { label: 'indigo-100', id: '#c5cae9', before: <span style={beforeOptions('#c5cae9')}></span> },
    { label: 'indigo-200', id: '#9fa8da', before: <span style={beforeOptions('#9fa8da')}></span> },
    { label: 'indigo-300', id: '#7986cb', before: <span style={beforeOptions('#7986cb')}></span> },
    { label: 'indigo-400', id: '#5c6bc0', before: <span style={beforeOptions('#5c6bc0')}></span> },
    { label: 'indigo-500', id: '#3f51b5', before: <span style={beforeOptions('#3f51b5')}></span> },
    { label: 'indigo-600', id: '#3949ab', before: <span style={beforeOptions('#3949ab')}></span> },
    { label: 'indigo-700', id: '#303f9f', before: <span style={beforeOptions('#303f9f')}></span> },
    { label: 'indigo-800', id: '#283593', before: <span style={beforeOptions('#283593')}></span> },
    { label: 'indigo-900', id: '#1a237e', before: <span style={beforeOptions('#1a237e')}></span> },
    { label: 'indigo-a-100', id: '#8c9eff', before: <span style={beforeOptions('#8c9eff')}></span> },
    { label: 'indigo-a-200', id: '#536dfe', before: <span style={beforeOptions('#536dfe')}></span> },
    { label: 'indigo-a-400', id: '#3d5afe', before: <span style={beforeOptions('#3d5afe')}></span> },
    { label: 'indigo-a-700', id: '#304ffe', before: <span style={beforeOptions('#304ffe')}></span> },
  ],
  /*Blue*/
  blue: [
    { label: 'blue-50', id: '#e3f2fd', before: <span style={beforeOptions('#e3f2fd')}></span> },
    { label: 'blue-100', id: '#bbdefb', before: <span style={beforeOptions('#bbdefb')}></span> },
    { label: 'blue-200', id: '#90caf9', before: <span style={beforeOptions('#90caf9')}></span> },
    { label: 'blue-300', id: '#64b5f6', before: <span style={beforeOptions('#64b5f6')}></span> },
    { label: 'blue-400', id: '#42a5f5', before: <span style={beforeOptions('#42a5f5')}></span> },
    { label: 'blue-500', id: '#2196f3', before: <span style={beforeOptions('#2196f3')}></span> },
    { label: 'blue-600', id: '#1e88e5', before: <span style={beforeOptions('#1e88e5')}></span> },
    { label: 'blue-700', id: '#1976d2', before: <span style={beforeOptions('#1976d2')}></span> },
    { label: 'blue-800', id: '#1565c0', before: <span style={beforeOptions('#1565c0')}></span> },
    { label: 'blue-900', id: '#0d47a1', before: <span style={beforeOptions('#0d47a1')}></span> },
    { label: 'blue-a-100', id: '#82b1ff', before: <span style={beforeOptions('#82b1ff')}></span> },
    { label: 'blue-a-200', id: '#448aff', before: <span style={beforeOptions('#448aff')}></span> },
    { label: 'blue-a-400', id: '#2979ff', before: <span style={beforeOptions('#2979ff')}></span> },
    { label: 'blue-a-700', id: '#066ae3', before: <span style={beforeOptions('#066ae3')}></span> },
  ],
  /*Light Blue*/
  lightblue: [
    { label: 'lightblue-50', id: '#e1f5fe', before: <span style={beforeOptions('#e1f5fe')}></span> },
    { label: 'lightblue-100', id: '#b3e5fc', before: <span style={beforeOptions('#b3e5fc')}></span> },
    { label: 'lightblue-200', id: '#81d4fa', before: <span style={beforeOptions('#81d4fa')}></span> },
    { label: 'lightblue-300', id: '#4fc3f7', before: <span style={beforeOptions('#4fc3f7')}></span> },
    { label: 'lightblue-400', id: '#29b6f6', before: <span style={beforeOptions('#29b6f6')}></span> },
    { label: 'lightblue-500', id: '#03a9f4', before: <span style={beforeOptions('#03a9f4')}></span> },
    { label: 'lightblue-600', id: '#039be5', before: <span style={beforeOptions('#039be5')}></span> },
    { label: 'lightblue-700', id: '#0288d1', before: <span style={beforeOptions('#0288d1')}></span> },
    { label: 'lightblue-800', id: '#0277bd', before: <span style={beforeOptions('#0277bd')}></span> },
    { label: 'lightblue-900', id: '#01579b', before: <span style={beforeOptions('#01579b')}></span> },
    { label: 'lightblue-a-100', id: '#80d8ff', before: <span style={beforeOptions('#80d8ff')}></span> },
    { label: 'lightblue-a-200', id: '#40c4ff', before: <span style={beforeOptions('#40c4ff')}></span> },
    { label: 'lightblue-a-400', id: '#00b0ff', before: <span style={beforeOptions('#00b0ff')}></span> },
    { label: 'lightblue-a-700', id: '#0091ea', before: <span style={beforeOptions('#0091ea')}></span> },
  ],
  /*Cyan*/
  cyan: [
    { label: 'cyan-50', id: '#e0f7fa', before: <span style={beforeOptions('#e0f7fa')}></span> },
    { label: 'cyan-100', id: '#b2ebf2', before: <span style={beforeOptions('#b2ebf2')}></span> },
    { label: 'cyan-200', id: '#80deea', before: <span style={beforeOptions('#80deea')}></span> },
    { label: 'cyan-300', id: '#4dd0e1', before: <span style={beforeOptions('#4dd0e1')}></span> },
    { label: 'cyan-400', id: '#26c6da', before: <span style={beforeOptions('#26c6da')}></span> },
    { label: 'cyan-500', id: '#00bcd4', before: <span style={beforeOptions('#00bcd4')}></span> },
    { label: 'cyan-600', id: '#00acc1', before: <span style={beforeOptions('#00acc1')}></span> },
    { label: 'cyan-700', id: '#0097a7', before: <span style={beforeOptions('#0097a7')}></span> },
    { label: 'cyan-800', id: '#00838f', before: <span style={beforeOptions('#00838f')}></span> },
    { label: 'cyan-900', id: '#006064', before: <span style={beforeOptions('#006064')}></span> },
    { label: 'cyan-a-100', id: '#84ffff', before: <span style={beforeOptions('#84ffff')}></span> },
    { label: 'cyan-a-200', id: '#18ffff', before: <span style={beforeOptions('#18ffff')}></span> },
    { label: 'cyan-a-400', id: '#00e5ff', before: <span style={beforeOptions('#00e5ff')}></span> },
    { label: 'cyan-a-700', id: '#00b8d4', before: <span style={beforeOptions('#00b8d4')}></span> },
  ],
  /*Teal*/
  teal: [
    { label: 'teal-50', id: '#e0f2f1', before: <span style={beforeOptions('#e0f2f1')}></span> },
    { label: 'teal-100', id: '#b2dfdb', before: <span style={beforeOptions('#b2dfdb')}></span> },
    { label: 'teal-200', id: '#80cbc4', before: <span style={beforeOptions('#80cbc4')}></span> },
    { label: 'teal-300', id: '#4db6ac', before: <span style={beforeOptions('#4db6ac')}></span> },
    { label: 'teal-400', id: '#26a69a', before: <span style={beforeOptions('#26a69a')}></span> },
    { label: 'teal-500', id: '#009688', before: <span style={beforeOptions('#009688')}></span> },
    { label: 'teal-600', id: '#00897b', before: <span style={beforeOptions('#00897b')}></span> },
    { label: 'teal-700', id: '#00796b', before: <span style={beforeOptions('#00796b')}></span> },
    { label: 'teal-800', id: '#00695c', before: <span style={beforeOptions('#00695c')}></span> },
    { label: 'teal-900', id: '#004d40', before: <span style={beforeOptions('#004d40')}></span> },
    { label: 'teal-a-100', id: '#a7ffeb', before: <span style={beforeOptions('#a7ffeb')}></span> },
    { label: 'teal-a-200', id: '#64ffda', before: <span style={beforeOptions('#64ffda')}></span> },
    { label: 'teal-a-400', id: '#1de9b6', before: <span style={beforeOptions('#1de9b6')}></span> },
    { label: 'teal-a-700', id: '#00bfa5', before: <span style={beforeOptions('#00bfa5')}></span> },
  ],
  /*Green*/
  green: [
    { label: 'green-50', id: '#e8f5e9', before: <span style={beforeOptions('#e8f5e9')}></span> },
    { label: 'green-100', id: '#c8e6c9', before: <span style={beforeOptions('#c8e6c9')}></span> },
    { label: 'green-200', id: '#a5d6a7', before: <span style={beforeOptions('#a5d6a7')}></span> },
    { label: 'green-300', id: '#81c784', before: <span style={beforeOptions('#81c784')}></span> },
    { label: 'green-400', id: '#66bb6a', before: <span style={beforeOptions('#66bb6a')}></span> },
    { label: 'green-500', id: '#4caf50', before: <span style={beforeOptions('#4caf50')}></span> },
    { label: 'green-600', id: '#43a047', before: <span style={beforeOptions('#43a047')}></span> },
    { label: 'green-700', id: '#388e3c', before: <span style={beforeOptions('#388e3c')}></span> },
    { label: 'green-800', id: '#2e7d32', before: <span style={beforeOptions('#2e7d32')}></span> },
    { label: 'green-900', id: '#1b5e20', before: <span style={beforeOptions('#1b5e20')}></span> },
    { label: 'green-a-100', id: '#b9f6ca', before: <span style={beforeOptions('#b9f6ca')}></span> },
    { label: 'green-a-200', id: '#69f0ae', before: <span style={beforeOptions('#69f0ae')}></span> },
    { label: 'green-a-400', id: '#00e676', before: <span style={beforeOptions('#00e676')}></span> },
    { label: 'green-a-700', id: '#00c853', before: <span style={beforeOptions('#00c853')}></span> },
  ],
  /*Light Green*/
  lightgreen: [
    { label: 'lightgreen-50', id: '#f1f8e9', before: <span style={beforeOptions('#f1f8e9')}></span> },
    { label: 'lightgreen-100', id: '#dcedc8', before: <span style={beforeOptions('#dcedc8')}></span> },
    { label: 'lightgreen-200', id: '#c5e1a5', before: <span style={beforeOptions('#c5e1a5')}></span> },
    { label: 'lightgreen-300', id: '#aed581', before: <span style={beforeOptions('#aed581')}></span> },
    { label: 'lightgreen-400', id: '#9ccc65', before: <span style={beforeOptions('#9ccc65')}></span> },
    { label: 'lightgreen-500', id: '#8bc34a', before: <span style={beforeOptions('#8bc34a')}></span> },
    { label: 'lightgreen-600', id: '#7cb342', before: <span style={beforeOptions('#7cb342')}></span> },
    { label: 'lightgreen-700', id: '#689f38', before: <span style={beforeOptions('#689f38')}></span> },
    { label: 'lightgreen-800', id: '#558b2f', before: <span style={beforeOptions('#558b2f')}></span> },
    { label: 'lightgreen-900', id: '#33691e', before: <span style={beforeOptions('#33691e')}></span> },
    { label: 'lightgreen-a-100', id: '#ccff90', before: <span style={beforeOptions('#ccff90')}></span> },
    { label: 'lightgreen-a-200', id: '#b2ff59', before: <span style={beforeOptions('#b2ff59')}></span> },
    { label: 'lightgreen-a-400', id: '#76ff03', before: <span style={beforeOptions('#76ff03')}></span> },
    { label: 'lightgreen-a-700', id: '#64dd17', before: <span style={beforeOptions('#64dd17')}></span> },
  ],
  /*Lime*/
  lime: [
    { label: 'lime-50', id: '#f9fbe7', before: <span style={beforeOptions('#f9fbe7')}></span> },
    { label: 'lime-100', id: '#f0f4c3', before: <span style={beforeOptions('#f0f4c3')}></span> },
    { label: 'lime-200', id: '#e6ee9c', before: <span style={beforeOptions('#e6ee9c')}></span> },
    { label: 'lime-300', id: '#dce775', before: <span style={beforeOptions('#dce775')}></span> },
    { label: 'lime-400', id: '#d4e157', before: <span style={beforeOptions('#d4e157')}></span> },
    { label: 'lime-500', id: '#cddc39', before: <span style={beforeOptions('#cddc39')}></span> },
    { label: 'lime-600', id: '#c0ca33', before: <span style={beforeOptions('#c0ca33')}></span> },
    { label: 'lime-700', id: '#afb42b', before: <span style={beforeOptions('#afb42b')}></span> },
    { label: 'lime-800', id: '#9e9d24', before: <span style={beforeOptions('#9e9d24')}></span> },
    { label: 'lime-900', id: '#827717', before: <span style={beforeOptions('#827717')}></span> },
    { label: 'lime-a-100', id: '#f4ff81', before: <span style={beforeOptions('#f4ff81')}></span> },
    { label: 'lime-a-200', id: '#eeff41', before: <span style={beforeOptions('#eeff41')}></span> },
    { label: 'lime-a-400', id: '#c6ff00', before: <span style={beforeOptions('#c6ff00')}></span> },
    { label: 'lime-a-700', id: '#aeea00', before: <span style={beforeOptions('#aeea00')}></span> },
  ],
  /*Yellow*/
  yellow: [
    { label: 'yellow-50', id: '#fffde7', before: <span style={beforeOptions('#fffde7')}></span> },
    { label: 'yellow-100', id: '#fff9c4', before: <span style={beforeOptions('#fff9c4')}></span> },
    { label: 'yellow-200', id: '#fff59d', before: <span style={beforeOptions('#fff59d')}></span> },
    { label: 'yellow-300', id: '#fff176', before: <span style={beforeOptions('#fff176')}></span> },
    { label: 'yellow-400', id: '#ffee58', before: <span style={beforeOptions('#ffee58')}></span> },
    { label: 'yellow-500', id: '#ffeb3b', before: <span style={beforeOptions('#ffeb3b')}></span> },
    { label: 'yellow-600', id: '#fdd835', before: <span style={beforeOptions('#fdd835')}></span> },
    { label: 'yellow-700', id: '#fbc02d', before: <span style={beforeOptions('#fbc02d')}></span> },
    { label: 'yellow-800', id: '#f9a825', before: <span style={beforeOptions('#f9a825')}></span> },
    { label: 'yellow-900', id: '#f57f17', before: <span style={beforeOptions('#f57f17')}></span> },
    { label: 'yellow-a-100', id: '#ffff8d', before: <span style={beforeOptions('#ffff8d')}></span> },
    { label: 'yellow-a-200', id: '#ffff00', before: <span style={beforeOptions('#ffff00')}></span> },
    { label: 'yellow-a-400', id: '#ffea00', before: <span style={beforeOptions('#ffea00')}></span> },
    { label: 'yellow-a-700', id: '#ffd600', before: <span style={beforeOptions('#ffd600')}></span> },
  ],
  /*Amber*/
  amber: [
    { label: 'amber-50', id: '#fff8e1', before: <span style={beforeOptions('#fff8e1')}></span> },
    { label: 'amber-100', id: '#ffecb3', before: <span style={beforeOptions('#ffecb3')}></span> },
    { label: 'amber-200', id: '#ffe082', before: <span style={beforeOptions('#ffe082')}></span> },
    { label: 'amber-300', id: '#ffd54f', before: <span style={beforeOptions('#ffd54f')}></span> },
    { label: 'amber-400', id: '#ffca28', before: <span style={beforeOptions('#ffca28')}></span> },
    { label: 'amber-500', id: '#ffc107', before: <span style={beforeOptions('#ffc107')}></span> },
    { label: 'amber-600', id: '#ffb300', before: <span style={beforeOptions('#ffb300')}></span> },
    { label: 'amber-700', id: '#ffa000', before: <span style={beforeOptions('#ffa000')}></span> },
    { label: 'amber-800', id: '#ff8f00', before: <span style={beforeOptions('#ff8f00')}></span> },
    { label: 'amber-900', id: '#ff6f00', before: <span style={beforeOptions('#ff6f00')}></span> },
    { label: 'amber-a-100', id: '#ffe57f', before: <span style={beforeOptions('#ffe57f')}></span> },
    { label: 'amber-a-200', id: '#ffd740', before: <span style={beforeOptions('#ffd740')}></span> },
    { label: 'amber-a-400', id: '#ffc400', before: <span style={beforeOptions('#ffc400')}></span> },
    { label: 'amber-a-700', id: '#ffab00', before: <span style={beforeOptions('#ffab00')}></span> },
  ],
  /*Orange*/
  orange: [
    { label: 'orange-50', id: '#fff3e0', before: <span style={beforeOptions('#fff3e0')}></span> },
    { label: 'orange-100', id: '#ffe0b2', before: <span style={beforeOptions('#ffe0b2')}></span> },
    { label: 'orange-200', id: '#ffcc80', before: <span style={beforeOptions('#ffcc80')}></span> },
    { label: 'orange-300', id: '#ffb74d', before: <span style={beforeOptions('#ffb74d')}></span> },
    { label: 'orange-400', id: '#ffa726', before: <span style={beforeOptions('#ffa726')}></span> },
    { label: 'orange-500', id: '#ff9800', before: <span style={beforeOptions('#ff9800')}></span> },
    { label: 'orange-600', id: '#fb8c00', before: <span style={beforeOptions('#fb8c00')}></span> },
    { label: 'orange-700', id: '#f57c00', before: <span style={beforeOptions('#f57c00')}></span> },
    { label: 'orange-800', id: '#ef6c00', before: <span style={beforeOptions('#ef6c00')}></span> },
    { label: 'orange-900', id: '#e65100', before: <span style={beforeOptions('#e65100')}></span> },
    { label: 'orange-a-100', id: '#ffd180', before: <span style={beforeOptions('#ffd180')}></span> },
    { label: 'orange-a-200', id: '#ffab40', before: <span style={beforeOptions('#ffab40')}></span> },
    { label: 'orange-a-400', id: '#ff9100', before: <span style={beforeOptions('#ff9100')}></span> },
    { label: 'orange-a-700', id: '#ff6d00', before: <span style={beforeOptions('#ff6d00')}></span> },
  ],
  /*Deep Orange*/
  deeporange: [
    { label: 'deeporange-50', id: '#fbe9e7', before: <span style={beforeOptions('#fbe9e7')}></span> },
    { label: 'deeporange-100', id: '#ffccbc', before: <span style={beforeOptions('#ffccbc')}></span> },
    { label: 'deeporange-200', id: '#ffab91', before: <span style={beforeOptions('#ffab91')}></span> },
    { label: 'deeporange-300', id: '#ff8a65', before: <span style={beforeOptions('#ff8a65')}></span> },
    { label: 'deeporange-400', id: '#ff7043', before: <span style={beforeOptions('#ff7043')}></span> },
    { label: 'deeporange-500', id: '#ff5722', before: <span style={beforeOptions('#ff5722')}></span> },
    { label: 'deeporange-600', id: '#f4511e', before: <span style={beforeOptions('#f4511e')}></span> },
    { label: 'deeporange-700', id: '#e64a19', before: <span style={beforeOptions('#e64a19')}></span> },
    { label: 'deeporange-800', id: '#d84315', before: <span style={beforeOptions('#d84315')}></span> },
    { label: 'deeporange-900', id: '#bf360c', before: <span style={beforeOptions('#bf360c')}></span> },
    { label: 'deeporange-a-100', id: '#ff9e80', before: <span style={beforeOptions('#ff9e80')}></span> },
    { label: 'deeporange-a-200', id: '#ff6e40', before: <span style={beforeOptions('#ff6e40')}></span> },
    { label: 'deeporange-a-400', id: '#ff3d00', before: <span style={beforeOptions('#ff3d00')}></span> },
    { label: 'deeporange-a-700', id: '#dd2c00', before: <span style={beforeOptions('#dd2c00')}></span> },
  ],
  /*Brown*/
  brown: [
    { label: 'brown-50', id: '#efebe9', before: <span style={beforeOptions('#efebe9')}></span> },
    { label: 'brown-100', id: '#d7ccc8', before: <span style={beforeOptions('#d7ccc8')}></span> },
    { label: 'brown-200', id: '#bcaaa4', before: <span style={beforeOptions('#bcaaa4')}></span> },
    { label: 'brown-300', id: '#a1887f', before: <span style={beforeOptions('#a1887f')}></span> },
    { label: 'brown-400', id: '#8d6e63', before: <span style={beforeOptions('#8d6e63')}></span> },
    { label: 'brown-500', id: '#795548', before: <span style={beforeOptions('#795548')}></span> },
    { label: 'brown-600', id: '#6d4c41', before: <span style={beforeOptions('#6d4c41')}></span> },
    { label: 'brown-700', id: '#5d4037', before: <span style={beforeOptions('#5d4037')}></span> },
    { label: 'brown-800', id: '#4e342e', before: <span style={beforeOptions('#4e342e')}></span> },
    { label: 'brown-900', id: '#3e2723', before: <span style={beforeOptions('#3e2723')}></span> },
  ],
  /*Grey*/
  grey: [
    { label: 'grey-0', id: '#ffffff', before: <span style={beforeOptions('#ffffff')}></span> },
    { label: 'grey-50', id: '#fafafa', before: <span style={beforeOptions('#fafafa')}></span> },
    { label: 'grey-100', id: '#f5f5f5', before: <span style={beforeOptions('#f5f5f5')}></span> },
    { label: 'grey-200', id: '#eeeeee', before: <span style={beforeOptions('#eeeeee')}></span> },
    { label: 'grey-300', id: '#e0e0e0', before: <span style={beforeOptions('#e0e0e0')}></span> },
    { label: 'grey-400', id: '#bdbdbd', before: <span style={beforeOptions('#bdbdbd')}></span> },
    { label: 'grey-500', id: '#9e9e9e', before: <span style={beforeOptions('#9e9e9e')}></span> },
    { label: 'grey-600', id: '#757575', before: <span style={beforeOptions('#757575')}></span> },
    { label: 'grey-700', id: '#616161', before: <span style={beforeOptions('#616161')}></span> },
    { label: 'grey-800', id: '#424242', before: <span style={beforeOptions('#424242')}></span> },
    { label: 'grey-900', id: '#212121', before: <span style={beforeOptions('#212121')}></span> },
    { label: 'grey-950', id: '#0b0c0c', before: <span style={beforeOptions('#0b0c0c')}></span> },
    { label: 'grey-1000', id: '#000000', before: <span style={beforeOptions('#000000')}></span> },
  ],
  /*Blue Grey*/
  bluegrey: [
    { label: 'bluegrey-50', id: '#eceff1', before: <span style={beforeOptions('#eceff1')}></span> },
    { label: 'bluegrey-100', id: '#cfd8dc', before: <span style={beforeOptions('#cfd8dc')}></span> },
    { label: 'bluegrey-200', id: '#b0bec5', before: <span style={beforeOptions('#b0bec5')}></span> },
    { label: 'bluegrey-300', id: '#90a4ae', before: <span style={beforeOptions('#90a4ae')}></span> },
    { label: 'bluegrey-400', id: '#78909c', before: <span style={beforeOptions('#78909c')}></span> },
    { label: 'bluegrey-500', id: '#5e7c8f', before: <span style={beforeOptions('#5e7c8f')}></span> },
    { label: 'bluegrey-600', id: '#546e7a', before: <span style={beforeOptions('#546e7a')}></span> },
    { label: 'bluegrey-700', id: '#455a64', before: <span style={beforeOptions('#455a64')}></span> },
    { label: 'bluegrey-800', id: '#37474f', before: <span style={beforeOptions('#37474f')}></span> },
    { label: 'bluegrey-900', id: '#263238', before: <span style={beforeOptions('#263238')}></span> },
  ],
};

const _colorSchemaOptions = [
  { label: 'Red', id: 'red', before: <span style={beforeOptions('#d50000')}></span> },
  { label: 'Pink', id: 'pink', before: <span style={beforeOptions('#c51162')}></span> },
  { label: 'Purple', id: 'purple', before: <span style={beforeOptions('#aa00ff')}></span> },
  { label: 'DeepPurple', id: 'deeppurple', before: <span style={beforeOptions('#6200ea')}></span> },
  { label: 'Indigo', id: 'indigo', before: <span style={beforeOptions('#304ffe')}></span> },
  { label: 'Blue', id: 'blue', before: <span style={beforeOptions('#066ae3')}></span> },
  { label: 'Light Blue', id: 'lightblue', before: <span style={beforeOptions('#0091ea')}></span> },
  { label: 'Cyan', id: 'cyan', before: <span style={beforeOptions('#00b8d4')}></span> },
  { label: 'Teal', id: 'teal', before: <span style={beforeOptions('#00bfa5')}></span> },
  { label: 'Green', id: 'green', before: <span style={beforeOptions('#00c853')}></span> },
  { label: 'Light Green', id: 'lightgreen', before: <span style={beforeOptions('#64dd17')}></span> },
  { label: 'Lime', id: 'lime', before: <span style={beforeOptions('#aeea00')}></span> },
  { label: 'Yellow', id: 'yellow', before: <span style={beforeOptions('#ffd600')}></span> },
  { label: 'Amber', id: 'amber', before: <span style={beforeOptions('#ffab00')}></span> },
  { label: 'Orange', id: 'orange', before: <span style={beforeOptions('#ff6d00')}></span> },
  { label: 'Deep Orange', id: 'deeporange', before: <span style={beforeOptions('#dd2c00')}></span> },
  { label: 'Brown', id: 'brown', before: <span style={beforeOptions('#3e2723')}></span> },
  { label: 'Grey', id: 'grey', before: <span style={beforeOptions('#000000')}></span> },
  { label: 'Blue Grey', id: 'bluegrey', before: <span style={beforeOptions('#263238')}></span> },
];

const _colorOptionsByCorporateSchema = {
  /*Corporate - Gray*/
  grey: [
    { label: 'grey-100', id: '#D2D4D6', before: <span style={beforeOptions('#D2D4D6')}></span> },
    { label: 'grey-200', id: '#A6ABB1', before: <span style={beforeOptions('#A6ABB1')}></span> },
    { label: 'grey-300', id: '#80858D', before: <span style={beforeOptions('#80858D')}></span> },
    { label: 'grey-400', id: '#5B626C', before: <span style={beforeOptions('#5B626C')}></span> },
    { label: 'grey-500', id: '#404955', before: <span style={beforeOptions('#404955')}></span> },
    { label: 'grey-600', id: '#323943', before: <span style={beforeOptions('#323943')}></span> },
    { label: 'grey-700', id: '#2D333C', before: <span style={beforeOptions('#2D333C')}></span> },
    { label: 'grey-800', id: '#282D34', before: <span style={beforeOptions('#282D34')}></span> },
    { label: 'grey-900', id: '#22272D', before: <span style={beforeOptions('#22272D')}></span> },
  ],

  /*Corporate - Turquoise*/
  turquoise: [
    { label: 'turquoise-100', id: '#D1F5F1', before: <span style={beforeOptions('#D1F5F1')}></span> },
    { label: 'turquoise-200', id: '#A8EBE5', before: <span style={beforeOptions('#A8EBE5')}></span> },
    { label: 'turquoise-300', id: '#7FE1D9', before: <span style={beforeOptions('#7FE1D9')}></span> },
    { label: 'turquoise-400', id: '#56D7CC', before: <span style={beforeOptions('#56D7CC')}></span> },
    { label: 'turquoise-500', id: '#30CCBF', before: <span style={beforeOptions('#30CCBF')}></span> },
    { label: 'turquoise-600', id: '#26A197', before: <span style={beforeOptions('#26A197')}></span> },
    { label: 'turquoise-700', id: '#218C83', before: <span style={beforeOptions('#218C83')}></span> },
    { label: 'turquoise-800', id: '#1C7870', before: <span style={beforeOptions('#1C7870')}></span> },
    { label: 'turquoise-900', id: '#17635D', before: <span style={beforeOptions('#17635D')}></span> },
  ],

  /*Corporate - Lime*/
  lime: [
    { label: 'lime-100', id: '#FAFCD5', before: <span style={beforeOptions('#FAFCD5')}></span> },
    { label: 'lime-200', id: '#F2F68E', before: <span style={beforeOptions('#F2F68E')}></span> },
    { label: 'lime-300', id: '#EDF25F', before: <span style={beforeOptions('#EDF25F')}></span> },
    { label: 'lime-400', id: '#E5EC18', before: <span style={beforeOptions('#E5EC18')}></span> },
    { label: 'lime-500', id: '#D4DB12', before: <span style={beforeOptions('#D4DB12')}></span> },
    { label: 'lime-600', id: '#BBC110', before: <span style={beforeOptions('#BBC110')}></span> },
    { label: 'lime-700', id: '#A4AA0E', before: <span style={beforeOptions('#A4AA0E')}></span> },
    { label: 'lime-800', id: '#8D920C', before: <span style={beforeOptions('#8D920C')}></span> },
    { label: 'lime-900', id: '#72760A', before: <span style={beforeOptions('#72760A')}></span> },
  ],

  /*Corporate - Teal*/
  teal: [
    { label: 'teal-100', id: '#B7E1E1', before: <span style={beforeOptions('#B7E1E1')}></span> },
    { label: 'teal-200', id: '#94D1D1', before: <span style={beforeOptions('#94D1D1')}></span> },
    { label: 'teal-300', id: '#5EBBBB', before: <span style={beforeOptions('#5EBBBB')}></span> },
    { label: 'teal-400', id: '#3B8C8C', before: <span style={beforeOptions('#3B8C8C')}></span> },
    { label: 'teal-500', id: '#337878', before: <span style={beforeOptions('#337878')}></span> },
    { label: 'teal-600', id: '#2C6868', before: <span style={beforeOptions('#2C6868')}></span> },
    { label: 'teal-700', id: '#245656', before: <span style={beforeOptions('#245656')}></span> },
    { label: 'teal-800', id: '#1D4444', before: <span style={beforeOptions('#1D4444')}></span> },
    { label: 'teal-900', id: '#153232', before: <span style={beforeOptions('#153232')}></span> },
  ],

  /*Corporate - Blue*/
  blue: [
    { label: 'blue-100', id: '#B3D7FE', before: <span style={beforeOptions('#B3D7FE')}></span> },
    { label: 'blue-200', id: '#81BDFE', before: <span style={beforeOptions('#81BDFE')}></span> },
    { label: 'blue-300', id: '#3595FD', before: <span style={beforeOptions('#3595FD')}></span> },
    { label: 'blue-400', id: '#026EE3', before: <span style={beforeOptions('#026EE3')}></span> },
    { label: 'blue-500', id: '#0262CA', before: <span style={beforeOptions('#0262CA')}></span> },
    { label: 'blue-600', id: '#0256B1', before: <span style={beforeOptions('#0256B1')}></span> },
    { label: 'blue-700', id: '#014A98', before: <span style={beforeOptions('#014A98')}></span> },
    { label: 'blue-800', id: '#013D7F', before: <span style={beforeOptions('#013D7F')}></span> },
    { label: 'blue-900', id: '#013165', before: <span style={beforeOptions('#013165')}></span> },
  ],

  /*Corporate - Orange*/
  orange: [
    { label: 'orange-100', id: '#FFE6CC', before: <span style={beforeOptions('#FFE6CC')}></span> },
    { label: 'orange-200', id: '#FFCD99', before: <span style={beforeOptions('#FFCD99')}></span> },
    { label: 'orange-300', id: '#FFB466', before: <span style={beforeOptions('#FFB466')}></span> },
    { label: 'orange-400', id: '#FF9B33', before: <span style={beforeOptions('#FF9B33')}></span> },
    { label: 'orange-500', id: '#FF8200', before: <span style={beforeOptions('#FF8200')}></span> },
    { label: 'orange-600', id: '#E57500', before: <span style={beforeOptions('#E57500')}></span> },
    { label: 'orange-700', id: '#CC6800', before: <span style={beforeOptions('#CC6800')}></span> },
    { label: 'orange-800', id: '#B25B00', before: <span style={beforeOptions('#B25B00')}></span> },
    { label: 'orange-900', id: '#994E00', before: <span style={beforeOptions('#994E00')}></span> },
  ],

  /*Corporate - Brand Colours*/
  brand: [
    {
      label: 'brand-red',
      id: 'var(--epods--color-corporate-red)',
      before: <span style={beforeOptions('var(--epods--color-corporate-red)')}></span>,
    },
    {
      label: 'brand-grey',
      id: 'var(--epods--color-corporate-brand-cool-grey-29)',
      before: <span style={beforeOptions('var(--epods--color-corporate-brand-cool-grey-29)')}></span>,
    },
    {
      label: 'brand-blue',
      id: 'var(--epods--color-corporate-brand-blue-40)',
      before: <span style={beforeOptions('var(--epods--color-corporate-brand-blue-40)')}></span>,
    },
  ],

  /*Corporate - Cool grey*/
  'cool-grey': [
    { label: 'cool-grey-15', id: '#21252C', before: <span style={beforeOptions('#21252C')}></span> },
    { label: 'cool-grey-29', id: '#404955', before: <span style={beforeOptions('#404955')}></span> },
    { label: 'cool-grey-35', id: '#505862', before: <span style={beforeOptions('#505862')}></span> },
    { label: 'cool-grey-47', id: '#677589', before: <span style={beforeOptions('#677589')}></span> },
    { label: 'cool-grey-60', id: '#8B97A7', before: <span style={beforeOptions('#8B97A7')}></span> },
    { label: 'cool-grey-73', id: '#B0B9C4', before: <span style={beforeOptions('#B0B9C4')}></span> },
    { label: 'cool-grey-78', id: '#BFC6CF', before: <span style={beforeOptions('#BFC6CF')}></span> },
    { label: 'cool-grey-87', id: '#D9DDE3', before: <span style={beforeOptions('#D9DDE3')}></span> },
    { label: 'cool-grey-94', id: '#EEEFF2', before: <span style={beforeOptions('#EEEFF2')}></span> },
    { label: 'cool-grey-97', id: '#F6F7F8', before: <span style={beforeOptions('#F6F7F8')}></span> },
  ],

  /*Corporate - warm grey */
  'warm-grey': [
    { label: 'warm-grey-23', id: '#3A3837', before: <span style={beforeOptions('#3A3837')}></span> },
    { label: 'warm-grey-46', id: '#787472', before: <span style={beforeOptions('#787472')}></span> },
    { label: 'warm-grey-87', id: '#E0DDDC', before: <span style={beforeOptions('#E0DDDC')}></span> },
  ],

  /*Corporate - Primary blue */
  'primary-blue': [
    { label: 'primary-blue-36', id: '#0258B5', before: <span style={beforeOptions('#0258B5')}></span> },
    { label: 'primary-blue-40', id: '#0262CA', before: <span style={beforeOptions('#0262CA')}></span> },
    { label: 'primary-blue-58', id: '#4D91DA', before: <span style={beforeOptions('#4D91DA')}></span> },
    { label: 'primary-blue-76', id: '#9AC0EA', before: <span style={beforeOptions('#9AC0EA')}></span> },
    { label: 'primary-blue-88', id: '#CDE0F4', before: <span style={beforeOptions('#CDE0F4')}></span> },
    { label: 'primary-blue-94', id: '#E5EFFA', before: <span style={beforeOptions('#E5EFFA')}></span> },
  ],

  /*Corporate - neutral*/
  neutral: [
    { label: 'neutral-black', id: '#000000', before: <span style={beforeOptions('#000000')}></span> },
    { label: 'neutral-white', id: '#FFFFFF', before: <span style={beforeOptions('#FFFFFF')}></span> },
  ],

  /*Corporate - transparents*/
  'neutral-transparents': [
    {
      label: 'neutral-black-transparent-40',
      id: 'rgba(0, 0, 0, 0.4)',
      before: <span style={beforeOptions('rgba(0, 0, 0, 0.4)')}></span>,
    },
    {
      label: 'neutral-black-transparent-15',
      id: 'rgba(0, 0, 0, 0.15)',
      before: <span style={beforeOptions('rgba(0, 0, 0, 0.15)')}></span>,
    },
    {
      label: 'neutral-black-transparent-5',
      id: 'rgba(0, 0, 0, 0.05)',
      before: <span style={beforeOptions('rgba(0, 0, 0, 0.05)')}></span>,
    },
    {
      label: 'neutral-white-transparent-80',
      id: 'rgba(255, 255, 255, 0.8)',
      before: <span style={beforeOptions('rgba(255, 255, 255, 0.8)')}></span>,
    },
    {
      label: 'neutral-white-transparent-60',
      id: 'rgba(255, 255, 255, 0.6)',
      before: <span style={beforeOptions('rgba(255, 255, 255, 0.6)')}></span>,
    },
    {
      label: 'neutral-white-transparent-45',
      id: 'rgba(255, 255, 255, 0.45)',
      before: <span style={beforeOptions('rgba(255, 255, 255, 0.45)')}></span>,
    },
    {
      label: 'neutral-white-transparent-5',
      id: 'rgba(255, 255, 255, 0.05)',
      before: <span style={beforeOptions('rgba(255, 255, 255, 0.05)')}></span>,
    },
    {
      label: 'neutral-grey-transparent-40',
      id: 'rgba(64, 73, 85, 0.4)',
      before: <span style={beforeOptions('rgba(64, 73, 85, 0.4)')}></span>,
    },
    {
      label: 'neutral-grey-transparent-30',
      id: 'rgba(64, 73, 85, 0.3)',
      before: <span style={beforeOptions('rgba(64, 73, 85, 0.3)')}></span>,
    },
    {
      label: 'neutral-grey-transparent-20',
      id: 'rgba(64, 73, 85, 0.2)',
      before: <span style={beforeOptions('rgba(64, 73, 85, 0.2)')}></span>,
    },
    {
      label: 'neutral-grey-transparent-15',
      id: 'rgba(64, 73, 85, 0.15)',
      before: <span style={beforeOptions('rgba(64, 73, 85, 0.15)')}></span>,
    },
    {
      label: 'neutral-grey-transparent-10',
      id: 'rgba(64, 73, 85, 0.1)',
      before: <span style={beforeOptions('rgba(64, 73, 85, 0.1)')}></span>,
    },
    {
      label: 'neutral-grey-transparent-5',
      id: 'rgba(64, 73, 85, 0.05)',
      before: <span style={beforeOptions('rgba(64, 73, 85, 0.05)')}></span>,
    },
  ],

  /*Corporate - utilitiy - error*/
  error: [
    { label: 'error', id: '#DD654B', before: <span style={beforeOptions('#DD654B')}></span> },
    { label: 'error-text', id: '#C1371B', before: <span style={beforeOptions('#C1371B')}></span> },
    { label: 'error-bg-darker', id: '#F8E0DB', before: <span style={beforeOptions('#F8E0DB')}></span> },
    { label: 'error-bg', id: '#F9EBE9', before: <span style={beforeOptions('#F9EBE9')}></span> },
  ],

  /*Corporate - utilitiy - success*/
  success: [
    { label: 'success', id: '#3E9006', before: <span style={beforeOptions('#3E9006')}></span> },
    { label: 'success-text', id: '#317404', before: <span style={beforeOptions('#317404')}></span> },
    { label: 'success-bg-darker', id: '#D8E8CC', before: <span style={beforeOptions('#D8E8CC')}></span> },
    { label: 'success-bg', id: '#ECF4E7', before: <span style={beforeOptions('#ECF4E7')}></span> },
  ],

  /*Corporate - utilitiy - warning*/
  warning: [
    { label: 'warning', id: '#FFBA00', before: <span style={beforeOptions('#FFBA00')}></span> },
    { label: 'warning-text', id: '#BD8C05', before: <span style={beforeOptions('#BD8C05')}></span> },
    { label: 'warning-bg-darker', id: '#FFF1CC', before: <span style={beforeOptions('#FFF1CC')}></span> },
    { label: 'warning-bg', id: '#FFF8E5', before: <span style={beforeOptions('#FFF8E5')}></span> },
  ],

  /*Corporate - utilitiy - info*/
  info: [
    { label: 'info', id: '#71A9EF', before: <span style={beforeOptions('#71A9EF')}></span> },
    { label: 'info-text', id: '#4473AC', before: <span style={beforeOptions('#4473AC')}></span> },
    { label: 'info-bg-darker', id: '#E3EEFC', before: <span style={beforeOptions('#E3EEFC')}></span> },
    { label: 'info-bg', id: '#ECF2F9', before: <span style={beforeOptions('#ECF2F9')}></span> },
  ],

  /*Corporate - utilitiy - focus*/
  focus: [
    {
      label: 'focus',
      id: 'rgba(0, 211, 255, 0.4)',
      before: <span style={beforeOptions('rgba(0, 211, 255, 0.4)')}></span>,
    },
    {
      label: 'focus-inverted',
      id: 'rgba(0, 211, 255, 1)',
      before: <span style={beforeOptions('rgba(0, 211, 255, 1)')}></span>,
    },
  ],
};

const _colorCorporateSchemaOptions = [
  { label: 'Grey', id: 'grey', before: <span style={beforeOptions('#22272D')}></span> },
  { label: 'Turquoise', id: 'turquoise', before: <span style={beforeOptions('#17635D')}></span> },
  { label: 'Lime', id: 'lime', before: <span style={beforeOptions('#72760A')}></span> },
  { label: 'Teal', id: 'teal', before: <span style={beforeOptions('#153232')}></span> },
  { label: 'Blue', id: 'blue', before: <span style={beforeOptions('#013165')}></span> },
  { label: 'Orange', id: 'orange', before: <span style={beforeOptions('#994E00')}></span> },
  { label: 'Brand', id: 'brand', before: <span style={beforeOptions('var(--epods--color-corporate-red)')}></span> },
  { label: 'Cool grey', id: 'cool-grey', before: <span style={beforeOptions('#F6F7F8')}></span> },
  { label: 'Warm grey', id: 'warm-grey', before: <span style={beforeOptions('#E0DDDC')}></span> },
  { label: 'primary blue', id: 'primary-blue', before: <span style={beforeOptions('#E5EFFA')}></span> },
  { label: 'Neutral', id: 'neutral', before: <span style={beforeOptions('#000000')}></span> },
  {
    label: 'Neutral transparents',
    id: 'neutral-transparents',
    before: <span style={beforeOptions('rgba(255, 255, 255, 0.45)')}></span>,
  },
  { label: 'Error', id: 'error', before: <span style={beforeOptions('#C1371B')}></span> },
  { label: 'Success', id: 'success', before: <span style={beforeOptions('#317404')}></span> },
  { label: 'Warning', id: 'warning', before: <span style={beforeOptions('#BD8C05')}></span> },
  { label: 'Info', id: 'info', before: <span style={beforeOptions('#4473AC')}></span> },
  { label: 'Focus', id: 'focus', before: <span style={beforeOptions('rgba(0, 211, 255, 0.4)')}></span> },
];

export const _variablesDropdown = {
  '--epods--color-text-primary': [
    {
      label: 'grey-950',
      id: 'var(--epods--color-grey-950)',
      before: <span style={beforeOptions('var(--epods--color-grey-950)')}></span>,
    },
  ],
  '--epods--color-text-secondary': [
    {
      label: 'grey-600',
      id: 'var(--epods--color-grey-600)',
      before: <span style={beforeOptions('var(--epods--color-grey-600)')}></span>,
    },
  ],
  '--epods--color-text-disabled': [
    {
      label: 'grey-600',
      id: 'var(--epods--color-grey-600)',
      before: <span style={beforeOptions('var(--epods--color-grey-600)')}></span>,
    },
  ],
  '--epods--color-text-primary-action': [
    {
      label: 'blue-a-700',
      id: 'var(--epods--color-blue-a-700)',
      before: <span style={beforeOptions('var(--epods--color-blue-a-700)')}></span>,
    },
  ],
  '--epods--color-text-inverted': [
    {
      label: 'grey-0',
      id: 'var(--epods--color-grey-0)',
      before: <span style={beforeOptions('var(--epods--color-grey-0)')}></span>,
    },
  ],
  '--epods--color-text-ds-blue': [
    {
      label: 'bluegrey-500',
      id: 'var(--epods--color-bluegrey-500)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-500)')}></span>,
    },
  ],
  '--epods--color-text-ds-dark': [
    {
      label: 'bluegrey-800',
      id: 'var(--epods--color-bluegrey-800)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-800)')}></span>,
    },
  ],
  '--epods--color-border': [
    {
      label: 'bluegrey-500',
      id: 'var(--epods--color-bluegrey-500)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-500)')}></span>,
    },
  ],
  '--epods--color-border-light': [
    {
      label: 'bluegrey-100',
      id: 'var(--epods--color-bluegrey-100)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-100)')}></span>,
    },
  ],
  '--epods--color-border-active': [
    {
      label: 'bluegrey-950',
      id: 'var(--epods--color-bluegrey-950)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-950)')}></span>,
    },
  ],
  '--epods--color-border-bg': [
    {
      label: 'grey-0',
      id: 'var(--epods--color-grey-0)',
      before: <span style={beforeOptions('var(--epods--color-grey-0)')}></span>,
    },
  ],
  '--epods--color-border-focus': [
    {
      label: 'blue-a-700',
      id: 'var(--epods--color-blue-a-700)',
      before: <span style={beforeOptions('var(--epods--color-blue-a-700)')}></span>,
    },
  ],
  '--epods--color-bg-canvas': [
    {
      label: 'grey-100',
      id: 'var(--epods--color-grey-100)',
      before: <span style={beforeOptions('var(--epods--color-grey-100)')}></span>,
    },
  ],
  '--epods--color-bg': [
    {
      label: 'grey-0',
      id: 'var(--epods--color-grey-0)',
      before: <span style={beforeOptions('var(--epods--color-grey-0)')}></span>,
    },
  ],
  '--epods--color-bg-light': [
    {
      label: 'grey-50',
      id: 'var(--epods--color-grey-50)',
      before: <span style={beforeOptions('var(--epods--color-grey-50)')}></span>,
    },
  ],
  '--epods--color-bg-transparent': [
    { label: 'transparent', id: 'transparent', before: <span style={beforeOptions('transparent')}></span> },
  ],
  '--epods--color-bg-first-elevation': [
    {
      label: 'grey-0',
      id: 'var(--epods--color-grey-0)',
      before: <span style={beforeOptions('var(--epods--color-grey-0)')}></span>,
    },
  ],
  '--epods--color-bg-second-elevation': [
    {
      label: 'grey-0',
      id: 'var(--epods--color-grey-0)',
      before: <span style={beforeOptions('var(--epods--color-grey-0)')}></span>,
    },
  ],
  '--epods--color-bg-third-elevation': [
    {
      label: 'grey-0',
      id: 'var(--epods--color-grey-0)',
      before: <span style={beforeOptions('var(--epods--color-grey-0)')}></span>,
    },
  ],
  '--epods--color-bg-forth-elevation': [
    {
      label: 'grey-0',
      id: 'var(--epods--color-grey-0)',
      before: <span style={beforeOptions('var(--epods--color-grey-0)')}></span>,
    },
  ],
  '--epods--color-bg-fifth-elevation': [
    {
      label: 'grey-0',
      id: 'var(--epods--color-grey-0)',
      before: <span style={beforeOptions('var(--epods--color-grey-0)')}></span>,
    },
  ],
  '--epods--color-bg-primary': [
    {
      label: 'blue-a-700',
      id: 'var(--epods--color-blue-a-700)',
      before: <span style={beforeOptions('var(--epods--color-blue-a-700)')}></span>,
    },
  ],
  '--epods--color-bg-secondary': [
    {
      label: 'bluegrey-50',
      id: 'var(--epods--color-bluegrey-50)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-50)')}></span>,
    },
  ],
  '--epods--color-bg-tertiary': [
    {
      label: 'grey-0',
      id: 'var(--epods--color-grey-0)',
      before: <span style={beforeOptions('var(--epods--color-grey-0)')}></span>,
    },
  ],
  '--epods--color-bg-toggle': [
    {
      label: 'grey-0',
      id: 'var(--epods--color-grey-0)',
      before: <span style={beforeOptions('var(--epods--color-grey-0)')}></span>,
    },
  ],
  '--epods--color-bg-heading': [
    {
      label: 'grey-100',
      id: 'var(--epods--color-grey-100)',
      before: <span style={beforeOptions('var(--epods--color-grey-100)')}></span>,
    },
  ],
  '--epods--color-bg-inactive': [
    {
      label: 'bluegrey-100',
      id: 'var(--epods--color-bluegrey-100)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-100)')}></span>,
    },
  ],
  '--epods--color-bg-inactive-boxes': [
    {
      label: 'bluegrey-200',
      id: 'var(--epods--color-bluegrey-200)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-200)')}></span>,
    },
  ],
  '--epods--color-bg-overlays': [
    {
      label: 'bluegrey-800',
      id: 'var(--epods--color-bluegrey-800)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-800)')}></span>,
    },
  ],
  '--epods--color-bg-visited': [
    {
      label: 'bluegrey-50',
      id: 'var(--epods--color-bluegrey-50)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-50)')}></span>,
    },
  ],
  '--epods--color-bg-input': [
    {
      label: 'grey-0',
      id: 'var(--epods--color-grey-0)',
      before: <span style={beforeOptions('var(--epods--color-grey-0)')}></span>,
    },
  ],
  '--epods--color-bg-input-readonly': [
    {
      label: 'bluegrey-50',
      id: 'var(--epods--color-bluegrey-50)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-50)')}></span>,
    },
  ],
  '--epods--color-bg-backdrop': [
    {
      label: 'rgba(11, 12, 12, 0.85)',
      id: 'rgba(11, 12, 12, 0.85)',
      before: <span style={beforeOptions('rgba(11, 12, 12, 0.85)')}></span>,
    },
  ],
  '--epods--color-bg-info': [
    {
      label: 'blue-50',
      id: 'var(--epods--color-blue-50)',
      before: <span style={beforeOptions('var(--epods--color-blue-50)')}></span>,
    },
  ],
  '--epods--color-bg-ds': [
    {
      label: 'bluegrey-500',
      id: 'var(--epods--color-bluegrey-500)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-500)')}></span>,
    },
  ],
  '--epods--color-bg-autofill': [
    {
      label: 'yellow-100',
      id: 'var(--epods--color-yellow-100)',
      before: <span style={beforeOptions('var(--epods--color-yellow-100)')}></span>,
    },
  ],
  '--epods--color-bg-hover': [
    {
      label: 'bluegrey-50',
      id: 'var(--epods--color-bluegrey-50)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-50)')}></span>,
    },
  ],
  '--epods--color-bg-primary-hover': [
    {
      label: 'blue-700',
      id: 'var(--epods--color-blue-700)',
      before: <span style={beforeOptions('var(--epods--color-blue-700)')}></span>,
    },
  ],
  '--epods--color-bg-secondary-hover': [
    {
      label: 'grey-100',
      id: 'var(--epods--color-grey-100)',
      before: <span style={beforeOptions('var(--epods--color-grey-100)')}></span>,
    },
  ],
  '--epods--color-bg-tertiary-hover': [
    {
      label: 'bluegrey-50',
      id: 'var(--epods--color-bluegrey-50)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-50)')}></span>,
    },
  ],
  '--epods--color-bg-toggle-hover': [
    {
      label: 'bluegrey-100',
      id: 'var(--epods--color-bluegrey-100)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-100)')}></span>,
    },
  ],
  '--epods--color-bg-heading-hover': [
    {
      label: 'bluegrey-50',
      id: 'var(--epods--color-bluegrey-50)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-50)')}></span>,
    },
  ],
  '--epods--color-bg-inactive-boxes-hover': [
    {
      label: 'bluegrey-100',
      id: 'var(--epods--color-bluegrey-100)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-100)')}></span>,
    },
  ],
  '--epods--color-bg-active': [
    {
      label: 'blue-50',
      id: 'var(--epods--color-blue-50)',
      before: <span style={beforeOptions('var(--epods--color-blue-50)')}></span>,
    },
  ],
  '--epods--color-bg-primary-active': [
    {
      label: 'blue-900',
      id: 'var(--epods--color-blue-900)',
      before: <span style={beforeOptions('var(--epods--color-blue-900)')}></span>,
    },
  ],
  '--epods--color-bg-secondary-active': [
    {
      label: 'bluegrey-200',
      id: 'var(--epods--color-bluegrey-200)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-200)')}></span>,
    },
  ],
  '--epods--color-bg-tertiary-active': [
    {
      label: 'bluegrey-100',
      id: 'var(--epods--color-bluegrey-100)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-100)')}></span>,
    },
  ],
  '--epods--color-bg-toggle-active': [
    {
      label: 'blue-50',
      id: 'var(--epods--color-blue-50)',
      before: <span style={beforeOptions('var(--epods--color-blue-50)')}></span>,
    },
  ],
  '--epods--color-bg-highlight-active': [
    {
      label: 'blue-a-100',
      id: 'var(--epods--color-blue-a-100)',
      before: <span style={beforeOptions('var(--epods--color-blue-a-100)')}></span>,
    },
  ],
  '--epods--color-bg-primary-disabled': [
    {
      label: 'blue-100',
      id: 'var(--epods--color-blue-100)',
      before: <span style={beforeOptions('var(--epods--color-blue-100)')}></span>,
    },
  ],
  '--epods--color-bg-secondary-disabled': [
    {
      label: 'grey-0',
      id: 'var(--epods--color-grey-0)',
      before: <span style={beforeOptions('var(--epods--color-grey-0)')}></span>,
    },
  ],
  '--epods--color-bg-tertiary-disabled': [
    {
      label: 'grey-0',
      id: 'var(--epods--color-grey-0)',
      before: <span style={beforeOptions('var(--epods--color-grey-0)')}></span>,
    },
  ],
  '--epods--color-bg-toggle-disabled': [
    {
      label: 'grey-0',
      id: 'var(--epods--color-grey-0)',
      before: <span style={beforeOptions('var(--epods--color-grey-0)')}></span>,
    },
  ],
  '--epods--color-bg-inactive-boxes-disabled': [
    {
      label: 'bluegrey-50',
      id: 'var(--epods--color-bluegrey-50)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-50)')}></span>,
    },
  ],
  '--epods--color-signal-success-bg': [
    {
      label: 'lightgreen-50',
      id: 'var(--epods--color-lightgreen-50)',
      before: <span style={beforeOptions('var(--epods--color-lightgreen-50)')}></span>,
    },
  ],
  '--epods--color-signal-success-border': [
    {
      label: 'lightgreen-800',
      id: 'var(--epods--color-lightgreen-800)',
      before: <span style={beforeOptions('var(--epods--color-lightgreen-800)')}></span>,
    },
  ],
  '--epods--color-signal-success-text': [
    {
      label: 'lightgreen-900',
      id: 'var(--epods--color-lightgreen-900)',
      before: <span style={beforeOptions('var(--epods--color-lightgreen-900)')}></span>,
    },
  ],
  '--epods--color-signal-success-icon': [
    {
      label: 'lightgreen-900',
      id: 'var(--epods--color-lightgreen-900)',
      before: <span style={beforeOptions('var(--epods--color-lightgreen-900)')}></span>,
    },
  ],
  '--epods--color-signal-warning-bg': [
    {
      label: 'orange-50',
      id: 'var(--epods--color-orange-50)',
      before: <span style={beforeOptions('var(--epods--color-orange-50)')}></span>,
    },
  ],
  '--epods--color-signal-warning-border': [
    {
      label: 'orange-800',
      id: 'var(--epods--color-orange-800)',
      before: <span style={beforeOptions('var(--epods--color-orange-800)')}></span>,
    },
  ],
  '--epods--color-signal-warning-text': [
    {
      label: 'orange-900',
      id: 'var(--epods--color-orange-900)',
      before: <span style={beforeOptions('var(--epods--color-orange-900)')}></span>,
    },
  ],
  '--epods--color-signal-warning-icon': [
    {
      label: 'orange-900',
      id: 'var(--epods--color-orange-900)',
      before: <span style={beforeOptions('var(--epods--color-orange-900)')}></span>,
    },
  ],
  '--epods--color-signal-error-bg': [
    {
      label: 'deeporange-50',
      id: 'var(--epods--color-deeporange-50)',
      before: <span style={beforeOptions('var(--epods--color-deeporange-50)')}></span>,
    },
  ],
  '--epods--color-signal-error-border': [
    {
      label: 'deeporange-800',
      id: 'var(--epods--color-deeporange-800)',
      before: <span style={beforeOptions('var(--epods--color-deeporange-800)')}></span>,
    },
  ],
  '--epods--color-signal-error-text': [
    {
      label: 'deeporange-900',
      id: 'var(--epods--color-deeporange-900)',
      before: <span style={beforeOptions('var(--epods--color-deeporange-900)')}></span>,
    },
  ],
  '--epods--color-signal-error-icon': [
    {
      label: 'deeporange-900',
      id: 'var(--epods--color-deeporange-900)',
      before: <span style={beforeOptions('var(--epods--color-deeporange-900)')}></span>,
    },
  ],
  '--epods--color-signal-info-bg': [
    {
      label: 'blue-50',
      id: 'var(--epods--color-blue-50)',
      before: <span style={beforeOptions('var(--epods--color-blue-50)')}></span>,
    },
  ],
  '--epods--color-signal-info-border': [
    {
      label: 'blue-800',
      id: 'var(--epods--color-blue-800)',
      before: <span style={beforeOptions('var(--epods--color-blue-800)')}></span>,
    },
  ],
  '--epods--color-signal-info-text': [
    {
      label: 'blue-900',
      id: 'var(--epods--color-blue-900)',
      before: <span style={beforeOptions('var(--epods--color-blue-900)')}></span>,
    },
  ],
  '--epods--color-signal-info-icon': [
    {
      label: 'blue-900',
      id: 'var(--epods--color-blue-900)',
      before: <span style={beforeOptions('var(--epods--color-blue-900)')}></span>,
    },
  ],
  '--epods--color-signal-neutral-border': [
    {
      label: 'border',
      id: 'var(--epods--color-border)',
      before: <span style={beforeOptions('var(--epods--color-border)')}></span>,
    },
  ],
  '--epods--color-text-button': [
    {
      label: 'grey-0',
      id: 'var(--epods--color-grey-0)',
      before: <span style={beforeOptions('var(--epods--color-grey-0)')}></span>,
    },
  ],
  '--epods--color-text-button-secondary': [
    {
      label: 'bluegrey-600',
      id: 'var(--epods--color-bluegrey-600)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-600)')}></span>,
    },
  ],
  '--epods--color-text-button-secondary-hover': [
    {
      label: 'bluegrey-700',
      id: 'var(--epods--color-bluegrey-700)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-700)')}></span>,
    },
  ],
  '--epods--color-text-button-secondary-active': [
    {
      label: 'bluegrey-800',
      id: 'var(--epods--color-bluegrey-800)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-800)')}></span>,
    },
  ],
  '--epods--color-text-button-secondary-disabled': [
    {
      label: 'bluegrey-200',
      id: 'var(--epods--color-bluegrey-200)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-200)')}></span>,
    },
  ],
  '--epods--color-text-button-tertiary': [
    {
      label: 'bluegrey-600',
      id: 'var(--epods--color-bluegrey-600)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-600)')}></span>,
    },
  ],
  '--epods--color-text-button-tertiary-hover': [
    {
      label: 'bluegrey-600',
      id: 'var(--epods--color-bluegrey-600)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-600)')}></span>,
    },
  ],
  '--epods--color-text-button-tertiary-active': [
    {
      label: 'bluegrey-700',
      id: 'var(--epods--color-bluegrey-700)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-700)')}></span>,
    },
  ],
  '--epods--color-text-button-toggle-hover': [
    {
      label: 'bluegrey-700',
      id: 'var(--epods--color-bluegrey-700)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-700)')}></span>,
    },
  ],
  '--epods--color-text-button-toggle-active': [
    {
      label: 'blue-a-700',
      id: 'var(--epods--color-blue-a-700)',
      before: <span style={beforeOptions('var(--epods--color-blue-a-700)')}></span>,
    },
  ],
  '--epods--color-text-button-tertiary-disabled': [
    {
      label: 'bluegrey-200',
      id: 'var(--epods--color-bluegrey-200)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-200)')}></span>,
    },
  ],
  '--epods--color-bg-badge-red': [
    {
      label: 'red-900',
      id: 'var(--epods--color-red-900)',
      before: <span style={beforeOptions('var(--epods--color-red-900)')}></span>,
    },
  ],
  '--epods--color-bg-badge-grey': [
    {
      label: 'bluegrey-50',
      id: 'var(--epods--color-bluegrey-50)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-50)')}></span>,
    },
  ],
  '--epods--color-bg-badge-green': [
    {
      label: 'lightgreen-800',
      id: 'var(--epods--color-lightgreen-800)',
      before: <span style={beforeOptions('var(--epods--color-lightgreen-800)')}></span>,
    },
  ],
  '--epods--color-bg-badge-red-disable': [
    {
      label: 'red-100',
      id: 'var(--epods--color-red-100)',
      before: <span style={beforeOptions('var(--epods--color-red-100)')}></span>,
    },
  ],
  '--epods--color-bg-badge-grey-disable': [
    {
      label: 'grey-100',
      id: 'var(--epods--color-grey-100)',
      before: <span style={beforeOptions('var(--epods--color-grey-100)')}></span>,
    },
  ],
  '--epods--color-bg-badge-green-disable': [
    {
      label: 'lightgreen-50',
      id: 'var(--epods--color-lightgreen-50)',
      before: <span style={beforeOptions('var(--epods--color-lightgreen-50)')}></span>,
    },
  ],
  '--epods--color-text-badge-red': [
    {
      label: 'grey-0',
      id: 'var(--epods--color-grey-0)',
      before: <span style={beforeOptions('var(--epods--color-grey-0)')}></span>,
    },
  ],
  '--epods--color-text-badge-grey': [
    {
      label: 'bluegrey-600',
      id: 'var(--epods--color-bluegrey-600)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-600)')}></span>,
    },
  ],
  '--epods--color-text-badge-green': [
    {
      label: 'grey-0',
      id: 'var(--epods--color-grey-0)',
      before: <span style={beforeOptions('var(--epods--color-grey-0)')}></span>,
    },
  ],
  '--epods--color-text-badge-red-disabled': [
    {
      label: 'grey-0',
      id: 'var(--epods--color-grey-0)',
      before: <span style={beforeOptions('var(--epods--color-grey-0)')}></span>,
    },
  ],
  '--epods--color-text-badge-grey-disabled': [
    {
      label: 'bluegrey-200',
      id: 'var(--epods--color-bluegrey-200)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-200)')}></span>,
    },
  ],
  '--epods--color-text-badge-green-disabled': [
    {
      label: 'grey-0',
      id: 'var(--epods--color-grey-0)',
      before: <span style={beforeOptions('var(--epods--color-grey-0)')}></span>,
    },
  ],
  '--epods--skeleton-background': [
    { label: 'linear-gradient', id: 'linear-gradient', before: <span style={beforeOptions('linear-gradient')}></span> },
  ],
  '--epods--skeleton-background-animation': [
    {
      label: 'grey-200',
      id: 'var(--epods--color-grey-200)',
      before: <span style={beforeOptions('var(--epods--color-grey-200)')}></span>,
    },
  ],
  '--epods--skeleton-background-animation-stripe': [
    {
      label: 'grey-100',
      id: 'var(--epods--color-grey-100)',
      before: <span style={beforeOptions('var(--epods--color-grey-100)')}></span>,
    },
  ],
  '--epods--color-btn-link-hover': [
    {
      label: 'blue-800',
      id: 'var(--epods--color-blue-800)',
      before: <span style={beforeOptions('var(--epods--color-blue-800)')}></span>,
    },
  ],
  '--epods--color-btn-link-active': [
    {
      label: 'blue-900',
      id: 'var(--epods--color-blue-900)',
      before: <span style={beforeOptions('var(--epods--color-blue-900)')}></span>,
    },
  ],
  '--epods--color-btn-link-disabled': [
    {
      label: 'blue-200',
      id: 'var(--epods--color-blue-200)',
      before: <span style={beforeOptions('var(--epods--color-blue-200)')}></span>,
    },
  ],
  '--epods--color-link-text': [
    {
      label: 'blue-800',
      id: 'var(--epods--color-blue-800)',
      before: <span style={beforeOptions('var(--epods--color-blue-800)')}></span>,
    },
  ],
  '--epods--color-link-text-hover': [
    {
      label: 'blue-800',
      id: 'var(--epods--color-blue-800)',
      before: <span style={beforeOptions('var(--epods--color-blue-800)')}></span>,
    },
  ],
  '--epods--color-link-text-active': [
    {
      label: 'blue-900',
      id: 'var(--epods--color-blue-900)',
      before: <span style={beforeOptions('var(--epods--color-blue-900)')}></span>,
    },
  ],
  '--epods--color-link-text-visited': [
    {
      label: 'deeppurple-400',
      id: 'var(--epods--color-deeppurple-400)',
      before: <span style={beforeOptions('var(--epods--color-deeppurple-400)')}></span>,
    },
  ],
  '--epods--color-link-text-disabled': [
    {
      label: 'blue-200',
      id: 'var(--epods--color-blue-200)',
      before: <span style={beforeOptions('var(--epods--color-blue-200)')}></span>,
    },
  ],
  '--epods--color-text-tab': [
    {
      label: 'bluegrey-600',
      id: 'var(--epods--color-bluegrey-600)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-600)')}></span>,
    },
  ],
  '--epods--color-text-tab-hover': [
    {
      label: 'bluegrey-900',
      id: 'var(--epods--color-bluegrey-900)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-900)')}></span>,
    },
  ],
  '--epods--color-text-tab-disabled': [
    {
      label: 'grey-500',
      id: 'var(--epods--color-grey-500)',
      before: <span style={beforeOptions('var(--epods--color-grey-500)')}></span>,
    },
  ],
  '--epods--color-bg-tag-indigo': [
    {
      label: 'indigo-50',
      id: 'var(--epods--color-indigo-50)',
      before: <span style={beforeOptions('var(--epods--color-indigo-50)')}></span>,
    },
  ],
  '--epods--color-bg-tag-cyan': [
    {
      label: 'cyan-50',
      id: 'var(--epods--color-cyan-50)',
      before: <span style={beforeOptions('var(--epods--color-cyan-50)')}></span>,
    },
  ],
  '--epods--color-bg-tag-bluegrey': [
    {
      label: 'bluegrey-50',
      id: 'var(--epods--color-bluegrey-50)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-50)')}></span>,
    },
  ],
  '--epods--color-bg-tag-outline': [
    {
      label: 'grey-0',
      id: 'var(--epods--color-grey-0)',
      before: <span style={beforeOptions('var(--epods--color-grey-0)')}></span>,
    },
  ],
  '--epods--color-bg-tag-indigo-hover': [
    {
      label: 'indigo-100',
      id: 'var(--epods--color-indigo-100)',
      before: <span style={beforeOptions('var(--epods--color-indigo-100)')}></span>,
    },
  ],
  '--epods--color-bg-tag-cyan-hover': [
    {
      label: 'cyan-100',
      id: 'var(--epods--color-cyan-100)',
      before: <span style={beforeOptions('var(--epods--color-cyan-100)')}></span>,
    },
  ],
  '--epods--color-bg-tag-bluegrey-hover': [
    {
      label: 'bluegrey-100',
      id: 'var(--epods--color-bluegrey-100)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-100)')}></span>,
    },
  ],
  '--epods--color-bg-tag-outline-hover': [
    {
      label: 'bluegrey-50',
      id: 'var(--epods--color-bluegrey-50)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-50)')}></span>,
    },
  ],
  '--epods--color-bg-tag-indigo-active': [
    {
      label: 'indigo-200',
      id: 'var(--epods--color-indigo-200)',
      before: <span style={beforeOptions('var(--epods--color-indigo-200)')}></span>,
    },
  ],
  '--epods--color-bg-tag-cyan-active': [
    {
      label: 'cyan-200',
      id: 'var(--epods--color-cyan-200)',
      before: <span style={beforeOptions('var(--epods--color-cyan-200)')}></span>,
    },
  ],
  '--epods--color-bg-tag-bluegrey-active': [
    {
      label: 'bluegrey-200',
      id: 'var(--epods--color-bluegrey-200)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-200)')}></span>,
    },
  ],
  '--epods--color-bg-tag-outline-active': [
    {
      label: 'bluegrey-100',
      id: 'var(--epods--color-bluegrey-100)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-100)')}></span>,
    },
  ],
  '--epods--color-bg-tag-disabled': [
    {
      label: 'grey-0',
      id: 'var(--epods--color-grey-0)',
      before: <span style={beforeOptions('var(--epods--color-grey-0)')}></span>,
    },
  ],
  '--epods--color-bg-tag-outline-disabled': [
    {
      label: 'grey-0',
      id: 'var(--epods--color-grey-0)',
      before: <span style={beforeOptions('var(--epods--color-grey-0)')}></span>,
    },
  ],
  '--epods--color-text-tag': [
    {
      label: 'bluegrey-800',
      id: 'var(--epods--color-bluegrey-800)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-800)')}></span>,
    },
  ],
  '--epods--color-text-tag-outline': [
    {
      label: 'grey-950',
      id: 'var(--epods--color-grey-950)',
      before: <span style={beforeOptions('var(--epods--color-grey-950)')}></span>,
    },
  ],
  '--epods--color-text-tag-disabled': [
    {
      label: 'bluegrey-200',
      id: 'var(--epods--color-bluegrey-200)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-200)')}></span>,
    },
  ],
  '--epods--color-text-tag-outline-disabled': [
    {
      label: 'grey-600',
      id: 'var(--epods--color-grey-600)',
      before: <span style={beforeOptions('var(--epods--color-grey-600)')}></span>,
    },
  ],
  '--epods--color-bg-spinner': [
    {
      label: 'bg-primary',
      id: 'var(--epods--color-bg-primary)',
      before: <span style={beforeOptions('var(--epods--color-bg-primary)')}></span>,
    },
  ],
  '--epods--color-bg-spinner-warning': [
    {
      label: 'signal-warning-icon',
      id: 'var(--epods--color-signal-warning-icon)',
      before: <span style={beforeOptions('var(--epods--color-signal-warning-icon)')}></span>,
    },
  ],
  '--epods--color-bg-spinner-validated': [
    {
      label: 'signal-success-icon',
      id: 'var(--epods--color-signal-success-icon)',
      before: <span style={beforeOptions('var(--epods--color-signal-success-icon)')}></span>,
    },
  ],
  '--epods--color-bg-spinner-error': [
    {
      label: 'signal-error-icon',
      id: 'var(--epods--color-signal-error-icon)',
      before: <span style={beforeOptions('var(--epods--color-signal-error-icon)')}></span>,
    },
  ],
  '--epods--color-bg-spinner-track': [
    {
      label: 'grey-200',
      id: 'var(--epods--color-grey-200)',
      before: <span style={beforeOptions('var(--epods--color-grey-200)')}></span>,
    },
  ],
  '--epods--color-bg-spinner-track-warning': [
    {
      label: 'signal-warning-bg',
      id: 'var(--epods--color-signal-warning-bg)',
      before: <span style={beforeOptions('var(--epods--color-signal-warning-bg)')}></span>,
    },
  ],
  '--epods--color-bg-spinner-track-validated': [
    {
      label: 'signal-success-bg',
      id: 'var(--epods--color-signal-success-bg)',
      before: <span style={beforeOptions('var(--epods--color-signal-success-bg)')}></span>,
    },
  ],
  '--epods--color-bg-spinner-track-error': [
    {
      label: 'signal-error-bg',
      id: 'var(--epods--color-signal-error-bg)',
      before: <span style={beforeOptions('var(--epods--color-signal-error-bg)')}></span>,
    },
  ],
  '--epods--color-bg-toggle-off': [
    {
      label: 'grey-600',
      id: 'var(--epods--color-grey-600)',
      before: <span style={beforeOptions('var(--epods--color-grey-600)')}></span>,
    },
  ],
  '--epods--color-bg-toggle-off-hover': [
    {
      label: 'grey-500',
      id: 'var(--epods--color-grey-500)',
      before: <span style={beforeOptions('var(--epods--color-grey-500)')}></span>,
    },
  ],
  '--epods--color-bg-toggle-off-disabled': [
    {
      label: 'grey-300',
      id: 'var(--epods--color-grey-300)',
      before: <span style={beforeOptions('var(--epods--color-grey-300)')}></span>,
    },
  ],
  '--epods--color-bg-toggle-error': [
    {
      label: 'deeporange-700',
      id: 'var(--epods--color-deeporange-700)',
      before: <span style={beforeOptions('var(--epods--color-deeporange-700)')}></span>,
    },
  ],
  '--epods--color-bg-toggle-error-hover': [
    {
      label: 'deeporange-600',
      id: 'var(--epods--color-deeporange-600)',
      before: <span style={beforeOptions('var(--epods--color-deeporange-600)')}></span>,
    },
  ],
  '--epods--box-shadow-first-bottom': [
    {
      label: '0px 1px 2px rgba(94, 124, 143, 0.4)',
      id: '0px 1px 2px rgba(94, 124, 143, 0.4)',
      before: <span style={beforeOptions('0px 1px 2px rgba(94, 124, 143, 0.4)')}></span>,
    },
  ],
  '--epods--box-shadow-first-top': [
    {
      label: '0px -1px 2px rgba(94, 124, 143, 0.4)',
      id: '0px -1px 2px rgba(94, 124, 143, 0.4)',
      before: <span style={beforeOptions('0px -1px 2px rgba(94, 124, 143, 0.4)')}></span>,
    },
  ],
  '--epods--box-shadow-first-right': [
    {
      label: '1px 0px 2px rgba(94, 124, 143, 0.4)',
      id: '1px 0px 2px rgba(94, 124, 143, 0.4)',
      before: <span style={beforeOptions('1px 0px 2px rgba(94, 124, 143, 0.4)')}></span>,
    },
  ],
  '--epods--box-shadow-first-left': [
    {
      label: '-1px 0px 2px rgba(94, 124, 143, 0.4)',
      id: '-1px 0px 2px rgba(94, 124, 143, 0.4)',
      before: <span style={beforeOptions('-1px 0px 2px rgba(94, 124, 143, 0.4)')}></span>,
    },
  ],
  '--epods--box-shadow-second-bottom': [
    {
      label: '0px 2px 4px rgba(94, 124, 143, 0.15)',
      id: '0px 2px 4px rgba(94, 124, 143, 0.15)',
      before: <span style={beforeOptions('0px 2px 4px rgba(94, 124, 143, 0.15)')}></span>,
    },
  ],
  '--epods--box-shadow-second-top': [
    {
      label: '0px -2px 4px rgba(94, 124, 143, 0.15)',
      id: '0px -2px 4px rgba(94, 124, 143, 0.15)',
      before: <span style={beforeOptions('0px -2px 4px rgba(94, 124, 143, 0.15)')}></span>,
    },
  ],
  '--epods--box-shadow-second-right': [
    {
      label: '2px 0px 4px rgba(94, 124, 143, 0.15)',
      id: '2px 0px 4px rgba(94, 124, 143, 0.15)',
      before: <span style={beforeOptions('2px 0px 4px rgba(94, 124, 143, 0.15)')}></span>,
    },
  ],
  '--epods--box-shadow-second-left': [
    {
      label: '-2px 0px 4px rgba(94, 124, 143, 0.15)',
      id: '-2px 0px 4px rgba(94, 124, 143, 0.15)',
      before: <span style={beforeOptions('-2px 0px 4px rgba(94, 124, 143, 0.15)')}></span>,
    },
  ],
  '--epods--box-shadow-third-bottom': [
    {
      label: '0px 4px 8px rgba(94, 124, 143, 0.3)',
      id: '0px 4px 8px rgba(94, 124, 143, 0.3)',
      before: <span style={beforeOptions('0px 4px 8px rgba(94, 124, 143, 0.3)')}></span>,
    },
  ],
  '--epods--box-shadow-third-top': [
    {
      label: '0px -4px 8px rgba(94, 124, 143, 0.3)',
      id: '0px -4px 8px rgba(94, 124, 143, 0.3)',
      before: <span style={beforeOptions('0px -4px 8px rgba(94, 124, 143, 0.3)')}></span>,
    },
  ],
  '--epods--box-shadow-third-right': [
    {
      label: '4px 0px 8px rgba(94, 124, 143, 0.3)',
      id: '4px 0px 8px rgba(94, 124, 143, 0.3)',
      before: <span style={beforeOptions('4px 0px 8px rgba(94, 124, 143, 0.3)')}></span>,
    },
  ],
  '--epods--box-shadow-third-left': [
    {
      label: '-4px 0px 8px rgba(94, 124, 143, 0.3)',
      id: '-4px 0px 8px rgba(94, 124, 143, 0.3)',
      before: <span style={beforeOptions('-4px 0px 8px rgba(94, 124, 143, 0.3)')}></span>,
    },
  ],
  '--epods--box-shadow-forth-bottom': [
    {
      label: '0px 8px 16px rgba(69, 90, 100, 0.3)',
      id: '0px 8px 16px rgba(69, 90, 100, 0.3)',
      before: <span style={beforeOptions('0px 8px 16px rgba(69, 90, 100, 0.3)')}></span>,
    },
  ],
  '--epods--box-shadow-forth-top': [
    {
      label: '0px -8px 16px rgba(69, 90, 100, 0.3)',
      id: '0px -8px 16px rgba(69, 90, 100, 0.3)',
      before: <span style={beforeOptions('0px -8px 16px rgba(69, 90, 100, 0.3)')}></span>,
    },
  ],
  '--epods--box-shadow-forth-right': [
    {
      label: '8px 0px 16px rgba(69, 90, 100, 0.3)',
      id: '8px 0px 16px rgba(69, 90, 100, 0.3)',
      before: <span style={beforeOptions('8px 0px 16px rgba(69, 90, 100, 0.3)')}></span>,
    },
  ],
  '--epods--box-shadow-forth-left': [
    {
      label: '-8px 0px 16px rgba(69, 90, 100, 0.3)',
      id: '-8px 0px 16px rgba(69, 90, 100, 0.3)',
      before: <span style={beforeOptions('-8px 0px 16px rgba(69, 90, 100, 0.3)')}></span>,
    },
  ],
  '--epods--box-shadow-fifth-bottom': [
    {
      label: '0px 16px 32px rgba(69, 90, 100, 0.3)',
      id: '0px 16px 32px rgba(69, 90, 100, 0.3)',
      before: <span style={beforeOptions('0px 16px 32px rgba(69, 90, 100, 0.3)')}></span>,
    },
  ],
  '--epods--box-shadow-fifth-top': [
    {
      label: '0px -16px 32px rgba(69, 90, 100, 0.3)',
      id: '0px -16px 32px rgba(69, 90, 100, 0.3)',
      before: <span style={beforeOptions('0px -16px 32px rgba(69, 90, 100, 0.3)')}></span>,
    },
  ],
  '--epods--box-shadow-fifth-right': [
    {
      label: '16px 0px 32px rgba(69, 90, 100, 0.3)',
      id: '16px 0px 32px rgba(69, 90, 100, 0.3)',
      before: <span style={beforeOptions('16px 0px 32px rgba(69, 90, 100, 0.3)')}></span>,
    },
  ],
  '--epods--box-shadow-fifth-left': [
    {
      label: '-16px 0px 32px rgba(69, 90, 100, 0.3)',
      id: '-16px 0px 32px rgba(69, 90, 100, 0.3)',
      before: <span style={beforeOptions('-16px 0px 32px rgba(69, 90, 100, 0.3)')}></span>,
    },
  ],
  '--epods--color-bg-scroll': [
    {
      label: 'grey-400',
      id: 'var(--epods--color-grey-400)',
      before: <span style={beforeOptions('var(--epods--color-grey-400)')}></span>,
    },
  ],
  '--epods--closebutton-size': [
    { label: '24px', id: '24px', before: <span style={beforeOptions('var(--epods--color-grey-0)')}></span> },
  ],
};

const customValueLabel = ({ option }: any) => {
  //const [css] = useStyletron();
  const styles = (color: string) => {
    return {
      marginRight: '8px',
      height: '16px',
      width: '16px',
      borderRadius: '4px',
      display: 'inline-block',
      backgroundColor: color,
      border: '1px solid var(--epods--color-border)',
    };
  };
  return (
    <React.Fragment>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <span style={styles(option.id)}></span> <span style={{ flex: '1 1 auto' }}>{option.label}</span>
      </div>
    </React.Fragment>
  );
};

export const capitalizeFirstLetter = (string) => {
  return string.charAt(0).toUpperCase() + string.slice(1);
};

export const ColorSelector = ({ label, defaultValue, selectCallback, theme, customPalette }: any) => {
  const [colorSchema, setColorSchema] = useState<any>([
    { label: 'Red', id: 'red', before: <span style={beforeOptions('#d50000')}></span> },
  ]);
  const [colorSchemaCorporate, setColorSchemaCorporate] = useState<any>([
    { label: 'grey', id: 'grey', before: <span style={beforeOptions('#d50000')}></span> },
  ]);
  const [radioValue, setRadioValue] = useState('0');
  const [colorOptions, setColorOptions] = useState<any>(defaultValue);
  const [inputValue, setInputValue] = useState<any>();

  const string = 'Hello, world!';
  const substring = 'world';

  useEffect(() => {
    if (colorOptions) {
      console.log('theme :::', theme);
      if (theme == '02') {
        setRadioValue('1');
        console.log('swith coporate', colorOptions, colorOptions[0].id.includes('neutral'));
        //setColorSchema
        switch (true) {
          case colorOptions[0].id.includes('turquoise') == true:
            setColorSchemaCorporate([
              { label: 'Turquoise', id: 'turquoise', before: <span style={beforeOptions('#17635D')}></span> },
            ]);
            break;
          case colorOptions[0].id.includes('lime') == true:
            setColorSchemaCorporate([
              { label: 'Lime', id: 'lime', before: <span style={beforeOptions('#72760A')}></span> },
            ]);
            break;
          case colorOptions[0].id.includes('teal') == true:
            setColorSchemaCorporate([
              { label: 'Teal', id: 'teal', before: <span style={beforeOptions('#153232')}></span> },
            ]);
            break;
          case colorOptions[0].id.includes('blue') == true:
            setColorSchemaCorporate([
              { label: 'Blue', id: 'blue', before: <span style={beforeOptions('#013165')}></span> },
            ]);
            break;
          case colorOptions[0].id.includes('orange') == true:
            setColorSchemaCorporate([
              { label: 'Orange', id: 'orange', before: <span style={beforeOptions('#994E00')}></span> },
            ]);
            break;
          case colorOptions[0].id.includes('brand') == true:
            setColorSchemaCorporate([
              {
                label: 'Brand',
                id: 'brand',
                before: <span style={beforeOptions('var(--epods--color-corporate-red)')}></span>,
              },
            ]);
            break;
          case colorOptions[0].id.includes('cool-grey') == true:
            setColorSchemaCorporate([
              { label: 'Cool grey', id: 'cool-grey', before: <span style={beforeOptions('#F6F7F8')}></span> },
            ]);
            break;
          case colorOptions[0].id.includes('warm-grey') == true:
            setColorSchemaCorporate([
              { label: 'Warm grey', id: 'warm-grey', before: <span style={beforeOptions('#E0DDDC')}></span> },
            ]);
            break;
          case colorOptions[0].id.includes('primary-blue') == true:
            setColorSchemaCorporate([
              { label: 'primary blue', id: 'primary-blue', before: <span style={beforeOptions('#E5EFFA')}></span> },
            ]);
            break;
          case colorOptions[0].id.includes('neutral') == true:
            console.log('Setting neutral');
            setColorSchemaCorporate([
              { label: 'Neutral', id: 'neutral', before: <span style={beforeOptions('#000000')}></span> },
            ]);
            break;
          case colorOptions[0].id.includes('neutral-transparents') == true:
            setColorSchemaCorporate([
              {
                label: 'Neutral transparents',
                id: 'neutral-transparents',
                before: <span style={beforeOptions('rgba(255, 255, 255, 0.45)')}></span>,
              },
            ]);
            break;
          case colorOptions[0].id.includes('error') == true:
            setColorSchemaCorporate([
              { label: 'Error', id: 'error', before: <span style={beforeOptions('#C1371B')}></span> },
            ]);
            break;
          case colorOptions[0].id.includes('success') == true:
            setColorSchemaCorporate([
              { label: 'Success', id: 'success', before: <span style={beforeOptions('#317404')}></span> },
            ]);
            break;
          case colorOptions[0].id.includes('warning') == true:
            setColorSchemaCorporate([
              { label: 'Warning', id: 'warning', before: <span style={beforeOptions('#BD8C05')}></span> },
            ]);
            break;
          case colorOptions[0].id.includes('info') == true:
            setColorSchemaCorporate([
              { label: 'Info', id: 'info', before: <span style={beforeOptions('#4473AC')}></span> },
            ]);
            break;
          case colorOptions[0].id.includes('focus') == true:
            setColorSchemaCorporate([
              { label: 'Focus', id: 'focus', before: <span style={beforeOptions('rgba(0, 211, 255, 0.4)')}></span> },
            ]);
            break;
          case colorOptions[0].id.includes('grey') == true:
            setColorSchemaCorporate([
              { label: 'Grey', id: 'grey', before: <span style={beforeOptions('#22272D')}></span> },
            ]);
            break;
        }
        console.log('selected value:', colorSchemaCorporate);
      } else {
        console.log('swith neutral', colorOptions);
        setRadioValue('0');
        switch (true) {
          case colorOptions[0].id.includes('bluegrey') == true:
            setColorSchema([
              { label: 'Blue Grey', id: 'bluegrey', before: <span style={beforeOptions('#263238')}></span> },
            ]);
            break;
          case colorOptions[0].id.includes('red') == true:
            setColorSchema([{ label: 'Red', id: 'red', before: <span style={beforeOptions('#d50000')}></span> }]);
            break;
          case colorOptions[0].id.includes('pink') == true:
            setColorSchema([{ label: 'Pink', id: 'pink', before: <span style={beforeOptions('#c51162')}></span> }]);
            break;
          case colorOptions[0].id.includes('purple') == true:
            setColorSchema([{ label: 'Purple', id: 'purple', before: <span style={beforeOptions('#aa00ff')}></span> }]);
            break;
          case colorOptions[0].id.includes('deeppurple') == true:
            setColorSchema([
              { label: 'DeepPurple', id: 'deeppurple', before: <span style={beforeOptions('#6200ea')}></span> },
            ]);
            break;
          case colorOptions[0].id.includes('indigo') == true:
            setColorSchema([{ label: 'Indigo', id: 'indigo', before: <span style={beforeOptions('#304ffe')}></span> }]);
            break;
          case colorOptions[0].id.includes('blue') == true:
            setColorSchema([{ label: 'Blue', id: 'blue', before: <span style={beforeOptions('#066ae3')}></span> }]);
            break;
          case colorOptions[0].id.includes('lightblue') == true:
            setColorSchema([
              { label: 'Light Blue', id: 'lightblue', before: <span style={beforeOptions('#0091ea')}></span> },
            ]);
            break;
          case colorOptions[0].id.includes('cyan') == true:
            setColorSchema([{ label: 'Cyan', id: 'cyan', before: <span style={beforeOptions('#00b8d4')}></span> }]);
            break;
          case colorOptions[0].id.includes('teal') == true:
            setColorSchema([{ label: 'Teal', id: 'teal', before: <span style={beforeOptions('#00bfa5')}></span> }]);
            break;
          case colorOptions[0].id.includes('green') == true:
            setColorSchema([{ label: 'Green', id: 'green', before: <span style={beforeOptions('#00c853')}></span> }]);
            break;
          case colorOptions[0].id.includes('lightgreen') == true:
            setColorSchema([
              { label: 'Light Green', id: 'lightgreen', before: <span style={beforeOptions('#64dd17')}></span> },
            ]);
            break;
          case colorOptions[0].id.includes('lime') == true:
            setColorSchema([{ label: 'Lime', id: 'lime', before: <span style={beforeOptions('#aeea00')}></span> }]);
            break;
          case colorOptions[0].id.includes('yellow') == true:
            setColorSchema([{ label: 'Yellow', id: 'yellow', before: <span style={beforeOptions('#ffd600')}></span> }]);
            break;
          case colorOptions[0].id.includes('amber') == true:
            setColorSchema([{ label: 'Amber', id: 'amber', before: <span style={beforeOptions('#ffab00')}></span> }]);
            break;
          case colorOptions[0].id.includes('orange') == true:
            setColorSchema([{ label: 'Orange', id: 'orange', before: <span style={beforeOptions('#ff6d00')}></span> }]);
            break;
          case colorOptions[0].id.includes('deeporange') == true:
            setColorSchema([
              { label: 'Deep Orange', id: 'deeporange', before: <span style={beforeOptions('#dd2c00')}></span> },
            ]);
            break;
          case colorOptions[0].id.includes('brown') == true:
            setColorSchema([{ label: 'Brown', id: 'brown', before: <span style={beforeOptions('#3e2723')}></span> }]);
            break;
          case colorOptions[0].id.includes('grey') == true:
            setColorSchema([{ label: 'Grey', id: 'grey', before: <span style={beforeOptions('#000000')}></span> }]);
            break;
        }
        //setColorSchemaCorporate
      }
    }
  }, []);

  const handleColorSchema = (newValue) => {
    setColorSchema(newValue);
  };

  const handleColorSchemaCorporate = (newValue) => {
    setColorSchemaCorporate(newValue);
  };

  const handleRadio = (e: any) => {
    setRadioValue(e.target.value);
  };

  const handleSelectColor = (params) => {
    setColorOptions(params.value);
    selectCallback && selectCallback(params.value);
  };

  return (
    <div className="d-flex flex-column gap-s w-100">
      <Label>{capitalizeFirstLetter(label.replace('--epods--', '').split('-').join(' '))}</Label>
      <RadioGroup
        name="option"
        align={'horizontal'}
        items={
          customPalette
            ? [
                {
                  label: 'Neutral palete',
                  value: '0',
                },
                {
                  label: 'Corporate palete',
                  value: '1',
                },
                {
                  label: 'Custom color',
                  value: '2',
                },
                {
                  label: 'Custom palette',
                  value: '3',
                },
              ]
            : [
                {
                  label: 'Neutral palete',
                  value: '0',
                },
                {
                  label: 'Corporate palete',
                  value: '1',
                },
                {
                  label: 'Custom color',
                  value: '2',
                },
              ]
        }
        value={radioValue}
        onChange={handleRadio}
      ></RadioGroup>
      <div className="d-flex gap-s w-100">
        {radioValue == '0' && (
          <>
            <div style={{ width: '140px' }}>
              <Dropdown
                value={colorSchema}
                onChange={(params) => {
                  handleColorSchema(params.value);
                  console.log(params.value);
                }}
                options={_colorSchemaOptions}
                escapeClearsValue
                onBlurResetsInput
                backspaceRemoves
                onSelectResetsInput
                creatable
                searchable
                clearable={false}
              ></Dropdown>
            </div>

            <div className="flex-grow-1">
              {colorOptions ? (
                <Dropdown
                  //options={_colorOptions}
                  options={[colorOptions, ..._colorOptionsBySchema[colorSchema[0].id]]}
                  searchable
                  clearable={false}
                  getValueLabel={customValueLabel}
                  maxDropdownHeight="400px"
                  creatable
                  value={colorOptions}
                  onChange={(params) => {
                    handleSelectColor(params);
                  }}
                  labelKey="id"
                  valueKey="label"
                />
              ) : (
                <p className="m-0 text-danger">Error on: {label}</p>
              )}
            </div>
          </>
        )}
        {radioValue == '1' && (
          <>
            <div style={{ width: '140px' }}>
              <Dropdown
                value={colorSchemaCorporate}
                onChange={(params) => {
                  handleColorSchemaCorporate(params.value);
                  console.log(params.value);
                }}
                options={_colorCorporateSchemaOptions}
                escapeClearsValue
                onBlurResetsInput
                backspaceRemoves
                onSelectResetsInput
                creatable
                searchable
                clearable={false}
              ></Dropdown>
            </div>

            <div className="flex-grow-1">
              {colorOptions ? (
                <Dropdown
                  //options={_colorOptions}
                  options={[colorOptions, ..._colorOptionsByCorporateSchema[colorSchemaCorporate[0].id]]}
                  searchable
                  clearable={false}
                  getValueLabel={customValueLabel}
                  maxDropdownHeight="400px"
                  creatable
                  value={colorOptions}
                  onChange={(params) => {
                    handleSelectColor(params);
                  }}
                  labelKey="id"
                  valueKey="label"
                />
              ) : (
                <p className="m-0 text-danger">Error on: {label}</p>
              )}
            </div>
          </>
        )}
        {radioValue == '3' && (
          <div className="flex-grow-1">
            <Dropdown
              //options={_colorOptions}
              options={[
                colorOptions,
                ...Object.keys(customPalette).map((key) => {
                  return { label: key, id: customPalette[key] };
                }),
              ]}
              searchable
              clearable={false}
              getValueLabel={customValueLabel}
              creatable
              value={colorOptions}
              onChange={(params) => {
                handleSelectColor(params);
              }}
              labelKey="id"
              valueKey="label"
              maxDropdownHeight="500px"
            />
          </div>
        )}
        {radioValue == '2' && (
          <div className="flex-grow-1">
            <Input
              type="color"
              value={inputValue}
              onChange={(e) => {
                setInputValue(e.target.value);
                selectCallback([{ id: e.target.value, label: e.target.value }]);
              }}
            />
          </div>
        )}
        <Button
          theme="secondary"
          className=""
          startEnhancer={<MIcon icon="undo" size="small" />}
          onClick={() => {
            setColorOptions(_variablesDropdown[label]);
            selectCallback(_variablesDropdown[label]);
          }}
        />
      </div>
      <hr />
    </div>
  );
};

export const ControlsIteration = ({ variables, colorOptions, handleVariablesCallback, theme, customPalette }) => {
  return (
    variables &&
    Object.keys(variables).map((_val, _key) => {
      return (
        <div className="d-flex justify-content-start">
          <ColorSelector
            key={_key}
            label={_val}
            defaultValue={colorOptions[_val]}
            selectCallback={(value) => {
              handleVariablesCallback(value, _val);
            }}
            theme={theme}
            customPalette={customPalette}
          />
        </div>
      );
    })
  );
};
