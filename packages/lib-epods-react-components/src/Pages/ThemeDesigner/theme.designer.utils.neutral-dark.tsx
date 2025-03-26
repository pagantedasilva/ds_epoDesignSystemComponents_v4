import React from 'react';
import { beforeOptions } from './theme.designer.utils';

export const _neutralDarkVariables = {
  text: {
    '--epods--color-text-primary': 'var(--epods--color-grey-0)',
    '--epods--color-text-secondary': 'var(--epods--color-grey-200)',
    '--epods--color-text-disabled': 'var(--epods--color-grey-400)',
    '--epods--color-text-primary-action': 'var(--epods--color-lightblue-100)',
    '--epods--color-text-inverted': 'var(--epods--color-grey-950)',
    '--epods--color-text-ds-blue': 'var(--epods--color-grey-0)',
    '--epods--color-text-ds-dark': 'var(--epods--color-grey-0)',
  },
  border: {
    '--epods--color-border': 'var(--epods--color-bluegrey-200)',
    '--epods--color-border-light': 'var(--epods--color-bluegrey-400)',
    '--epods--color-border-active': 'var(--epods--color-grey-0)',
    '--epods--color-border-bg': 'var(--epods--color-bluegrey-900)',
    '--epods--color-border-focus': 'var(--epods--color-bg-primary)',
  },
  background: {
    '--epods--color-bg-canvas': '#191f22',
    '--epods--color-bg': 'var(--epods--color-bluegrey-900)',
    '--epods--color-bg-light': '#21292c',
    '--epods--color-bg-transparent': 'transparent',
    '--epods--color-bg-primary': 'var(--epods--color-lightblue-100)',
    '--epods--color-bg-secondary': 'var(--epods--color-grey-600)',
    '--epods--color-bg-tertiary': 'var(--epods--color-bluegrey-900)',
    '--epods--color-bg-toggle': 'var(--epods--color-bluegrey-900)',
    '--epods--color-bg-heading': '#404b50',
    '--epods--color-bg-inactive': 'var(--epods--color-grey-600)',
    '--epods--color-bg-inactive-boxes': 'var(--epods--color-grey-0)',
    '--epods--color-bg-overlays': 'var(--epods--color-bluegrey-100)',
    '--epods--color-bg-visited': 'var(--epods--color-bluegrey-900)',
    '--epods--color-bg-input': 'var(--epods--color-bluegrey-900)',
    '--epods--color-bg-input-readonly': 'var(--epods--color-bluegrey-700)',
    '--epods--color-bg-backdrop': 'var(--epods--color-grey-950)',
    '--epods--color-bg-info': 'var(--epods--color-bluegrey-700)',
    '--epods--color-bg-ds': 'var(--epods--color-grey-0)',
    '--epods--color-bg-autofill': '#696b58',
  },
  backgroundhover: {
    '--epods--color-bg-hover': 'var(--epods--color-bluegrey-800)',
    '--epods--color-bg-primary-hover': 'var(--epods--color-lightblue-50)',
    '--epods--color-bg-secondary-hover': 'var(--epods--color-grey-700)',
    '--epods--color-bg-tertiary-hover': 'var(--epods--color-bluegrey-800)',
    '--epods--color-bg-toggle-hover': 'var(--epods--color-bluegrey-700)',
    '--epods--color-bg-heading-hover': '#3a444a',
    '--epods--color-bg-inactive-boxes-hover': 'var(--epods--color-grey-400)',
  },
  backgroundactive: {
    '--epods--color-bg-active': 'var(--epods--color-bluegrey-700)',
    '--epods--color-bg-primary-active': 'var(--epods--color-lightblue-200)',
    '--epods--color-bg-secondary-active': 'var(--epods--color-grey-800)',
    '--epods--color-bg-tertiary-active': 'var(--epods--color-bluegrey-700)',
    '--epods--color-bg-toggle-active': 'var(--epods--color-bluegrey-600)',
    '--epods--color-bg-highlight-active': 'var(--epods--color-lightblue-100)',
  },
  backgrounddisabled: {
    '--epods--color-bg-primary-disabled': '#809cab',
    '--epods--color-bg-secondary-disabled': '#565a5c',
    '--epods--color-bg-tertiary-disabled': 'var(--epods--color-bluegrey-900)',
    '--epods--color-bg-toggle-disabled': 'var(--epods--color-bluegrey-900)',
    '--epods--color-bg-inactive-boxes-disabled': '#686e71',
  },
  elevation: {
    '--epods--color-bg-first-elevation': '#2c363b',
    '--epods--color-bg-second-elevation': '#2f3a40',
    '--epods--color-bg-third-elevation': '#333e44',
    '--epods--color-bg-forth-elevation': '#3a444a',
    '--epods--color-bg-fifth-elevation': '#404b50',
    '--epods--box-shadow-first-bottom': '0px 1px 2px rgba(0, 0, 0, 0.4)',
    '--epods--box-shadow-first-top': '0px -1px 2px rgba(0, 0, 0, 0.4)',
    '--epods--box-shadow-first-right': '1px 0px 2px rgba(0, 0, 0, 0.4)',
    '--epods--box-shadow-first-left': '-1px 0px 2px rgba(0, 0, 0, 0.4)',
    '--epods--box-shadow-second-bottom': '0px 2px 4px rgba(0, 0, 0, 0.15)',
    '--epods--box-shadow-second-top': '0px -2px 4px rgba(0, 0, 0, 0.15)',
    '--epods--box-shadow-second-right': '2px 0px 4px rgba(0, 0, 0, 0.15)',
    '--epods--box-shadow-second-left': '-2px 0px 4px rgba(0, 0, 0, 0.15)',
    '--epods--box-shadow-third-bottom': '0px 4px 8px rgba(0, 0, 0, 0.3)',
    '--epods--box-shadow-third-top': '0px -4px 8px rgba(0, 0, 0, 0.3)',
    '--epods--box-shadow-third-right': '4px 0px 8px rgba(0, 0, 0, 0.3)',
    '--epods--box-shadow-third-left': '-4px 0px 8px rgba(0, 0, 0, 0.3)',
    '--epods--box-shadow-forth-bottom': '0px 8px 16px rgba(0, 0, 0, 0.3)',
    '--epods--box-shadow-forth-top': '0px -8px 16px rgba(0, 0, 0, 0.3)',
    '--epods--box-shadow-forth-right': '8px 0px 16px rgba(0, 0, 0, 0.3)',
    '--epods--box-shadow-forth-left': '-8px 0px 16px rgba(0, 0, 0, 0.3)',
    '--epods--box-shadow-fifth-bottom': '0px 16px 32px rgba(0, 0, 0, 0.3)',
    '--epods--box-shadow-fifth-top': '0px -16px 32px rgba(0, 0, 0, 0.3)',
    '--epods--box-shadow-fifth-right': '16px 0px 32px rgba(0, 0, 0, 0.3)',
    '--epods--box-shadow-fifth-left': '-16px 0px 32px rgba(0, 0, 0, 0.3)',
  },
  signal: {
    '--epods--color-signal-success-bg': '#435046',
    '--epods--color-signal-success-border': 'var(--epods--color-lightgreen-300)',
    '--epods--color-signal-success-text': 'var(--epods--color-lightgreen-100)',
    '--epods--color-signal-success-icon': 'var(--epods--color-lightgreen-300)',
    '--epods--color-signal-warning-bg': '#604d41',
    '--epods--color-signal-warning-border': 'var(--epods--color-orange-300)',
    '--epods--color-signal-warning-text': 'var(--epods--color-orange-100)',
    '--epods--color-signal-warning-icon': 'var(--epods--color-orange-300)',
    '--epods--color-signal-error-bg': '#574040',
    '--epods--color-signal-error-border': 'var(--epods--color-red-300)',
    '--epods--color-signal-error-text': 'var(--epods--color-red-100)',
    '--epods--color-signal-error-icon': 'var(--epods--color-red-300)',
    '--epods--color-signal-info-bg': '#3b4a5d',
    '--epods--color-signal-info-border': 'var(--epods--color-blue-300)',
    '--epods--color-signal-info-text': 'var(--epods--color-blue-100)',
    '--epods--color-signal-info-icon': 'var(--epods--color-blue-300);   ',
    '--epods--color-signal-neutral-border': 'var(--epods--color-bluegrey-200)',
  },
  button: {
    '--epods--color-text-button': 'var(--epods--color-grey-950)',
    '--epods--color-text-button-secondary': 'var(--epods--color-grey-0)',
    '--epods--color-text-button-secondary-hover': 'var(--epods--color-grey-0)',
    '--epods--color-text-button-secondary-active': 'var(--epods--color-grey-0)',
    '--epods--color-text-button-secondary-disabled': 'var(--epods--color-grey-400)',
    '--epods--color-text-button-tertiary': 'var(--epods--color-grey-0)',
    '--epods--color-text-button-tertiary-hover': 'var(--epods--color-grey-0)',
    '--epods--color-text-button-tertiary-active': 'var(--epods--color-grey-0)',
    '--epods--color-text-button-tertiary-disabled': 'var(--epods--color-grey-400)',
    '--epods--color-text-button-toggle': 'var(--epods--color-grey-0)',
    '--epods--color-text-button-toggle-hover': 'var(--epods--color-grey-0)',
    '--epods--color-text-button-toggle-active': 'var(--epods--color-grey-0)',
    '--epods--color-text-button-toggle-disabled': 'var(--epods--color-grey-400)',
  },
  badge: {
    '--epods--color-bg-badge-red': 'var(--epods--color-red-200)',
    '--epods--color-bg-badge-green': 'var(--epods--color-lightgreen-200)',
    '--epods--color-bg-badge-blue': 'var(--epods--color-lightblue-100)',
    '--epods--color-bg-badge-grey': 'var(--epods--color-bluegrey-500)',
    '--epods--color-bg-badge-red-disabled': 'var(--epods--color-red-100)',
    '--epods--color-bg-badge-grey-disabled': '#4b5e6b',
    '--epods--color-bg-badge-green-disabled': 'var(--epods--color-lightgreen-100)',
    '--epods--color-bg-badge-blue-disabled': 'var(--epods--color-bg-primary-disabled)',
    '--epods--color-text-badge-red': 'var(--epods--color-grey-950)',
    '--epods--color-text-badge-green': 'var(--epods--color-grey-950)',
    '--epods--color-text-badge-blue': 'var(--epods--color-grey-950)',
    '--epods--color-text-badge-grey': 'var(--epods--color-grey-0)',
    '--epods--color-text-badge-red-disabled': 'var(--epods--color-grey-400)',
    '--epods--color-text-badge-grey-disabled': 'var(--epods--color-grey-400)',
    '--epods--color-text-badge-green-disabled': 'var(--epods--color-grey-400)',
    '--epods--color-text-badge-blue-disabled': 'var(--epods--color-grey-400)',
    '--epods--color-border-badge-red': 'var(--epods--color-bluegrey-900)',
    '--epods--color-border-badge-grey': 'var(--epods--color-bluegrey-500)',
    '--epods--color-border-badge-green': 'var(--epods--color-bluegrey-900)',
    '--epods--color-border-badge-blue': 'var(--epods--color-bluegrey-900)',
    '--epods--color-border-badge-red-disabled': 'var(--epods--color-bluegrey-900)',
    '--epods--color-border-badge-grey-disabled': 'var(--epods--color-bluegrey-400)',
    '--epods--color-border-badge-green-disabled': 'var(--epods--color-bluegrey-900)',
    '--epods--color-border-badge-blue-disabled': 'var(--epods--color-bluegrey-900);           ',
  },
  skeleton: {
    '--epods--skeleton-background': 'linear-gradient(99deg, #657d88 0%, #546e7a 100%)',
    '--epods--skeleton-background-animation': '#546e7a',
    '--epods--skeleton-background-animation-stripe': '#657d88',
  },
  link: {
    '--epods--color-btn-link-hover': 'var(--epods--color-lightblue-100)',
    '--epods--color-btn-link-active': 'var(--epods--color-lightblue-50)',
    '--epods--color-btn-link-disabled': 'var(--epods--color-bluegrey-200)',
    '--epods--color-link-text': 'var(--epods--color-lightblue-100)',
    '--epods--color-link-text-hover': 'var(--epods--color-lightblue-100)',
    '--epods--color-link-text-active': 'var(--epods--color-lightblue-50)',
    '--epods--color-link-text-visited': 'var(--epods--color-deeppurple-100)',
    '--epods--color-link-text-disabled': 'var(--epods--color-bluegrey-200)',
  },
  tab: {
    '--epods--color-text-tab': 'var(--epods--color-grey-0)',
    '--epods--color-text-tab-hover': 'var(--epods--color-bluegrey-200)',
    '--epods--color-text-tab-disabled': 'var(--epods--color-grey-400)',
  },
  tag: {
    '--epods--color-bg-tag-indigo': 'var(--epods--color-indigo-200)',
    '--epods--color-bg-tag-cyan': 'var(--epods--color-cyan-200)',
    '--epods--color-bg-tag-bluegrey': 'var(--epods--color-bluegrey-200)',
    '--epods--color-bg-tag-outline': 'var(--epods--color-bluegrey-900)',
    '--epods--color-bg-tag-indigo-hover': 'var(--epods--color-indigo-300)',
    '--epods--color-bg-tag-cyan-hover': 'var(--epods--color-cyan-300)',
    '--epods--color-bg-tag-bluegrey-hover': 'var(--epods--color-bluegrey-300)',
    '--epods--color-bg-tag-outline-hover': 'var(--epods--color-bluegrey-800)',
    '--epods--color-bg-tag-indigo-active': 'var(--epods--color-indigo-400)',
    '--epods--color-bg-tag-cyan-active': 'var(--epods--color-cyan-400)',
    '--epods--color-bg-tag-bluegrey-active': 'var(--epods--color-bluegrey-400)',
    '--epods--color-bg-tag-outline-active': 'var(--epods--color-bluegrey-100)',
    '--epods--color-bg-tag-disabled': 'var(--epods--color-bg-secondary-disabled)',
    '--epods--color-bg-tag-outline-disabled': 'var(--epods--color-bluegrey-900)',
    '--epods--color-text-tag': 'var(--epods--color-grey-950)',
    '--epods--color-text-tag-outline': 'var(--epods--color-grey-0)',
    '--epods--color-text-tag-disabled': 'var(--epods--color-grey-950)',
    '--epods--color-text-tag-outline-disabled': 'var(--epods--color-grey-400)',
    '--epods--color-border-tag': 'var(--epods--color-bluegrey-900)',
    '--epods--color-border-tag-outline': 'var(--epods--color-grey-0)',
    '--epods--color-border-tag-disabled': 'var(--epods--color-bluegrey-900)',
    '--epods--color-border-tag-outline-disabled': 'var(--epods--color-grey-400)',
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
    '--epods--color-bg-toggle-off': 'var(--epods--color-grey-500)',
    '--epods--color-bg-toggle-off-hover': 'var(--epods--color-grey-400)',
    '--epods--color-bg-toggle-off-disabled': '#686e71',
    '--epods--color-bg-toggle-error': 'var(--epods--color-red-300)',
    '--epods--color-bg-toggle-error-hover': 'var(--epods--color-red-200)',
  },
  other: {
    '--epods--color-bg-scroll': 'var(--epods--color-grey-400)',
    '--epods--closebutton-size': '24px',
  },
};

export const _neutralDarkVariablesDropdown = {
  '--epods--color-text-primary': [
    {
      label: 'grey-0',
      id: 'var(--epods--color-grey-0)',
      before: <span style={beforeOptions('var(--epods--color-grey-0)')}></span>,
    },
  ],
  '--epods--color-text-secondary': [
    {
      label: 'grey-200',
      id: 'var(--epods--color-grey-200)',
      before: <span style={beforeOptions('var(--epods--color-grey-200)')}></span>,
    },
  ],
  '--epods--color-text-disabled': [
    {
      label: 'grey-400',
      id: 'var(--epods--color-grey-400)',
      before: <span style={beforeOptions('var(--epods--color-grey-400)')}></span>,
    },
  ],
  '--epods--color-text-primary-action': [
    {
      label: 'lightblue-100',
      id: 'var(--epods--color-lightblue-100)',
      before: <span style={beforeOptions('var(--epods--color-lightblue-100)')}></span>,
    },
  ],
  '--epods--color-text-inverted': [
    {
      label: 'grey-950',
      id: 'var(--epods--color-grey-950)',
      before: <span style={beforeOptions('var(--epods--color-grey-950)')}></span>,
    },
  ],
  '--epods--color-text-ds-blue': [
    {
      label: 'grey-0',
      id: 'var(--epods--color-grey-0)',
      before: <span style={beforeOptions('var(--epods--color-grey-0)')}></span>,
    },
  ],
  '--epods--color-text-ds-dark': [
    {
      label: 'grey-0',
      id: 'var(--epods--color-grey-0)',
      before: <span style={beforeOptions('var(--epods--color-grey-0)')}></span>,
    },
  ],
  '--epods--color-border': [
    {
      label: 'bluegrey-200',
      id: 'var(--epods--color-bluegrey-200)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-200)')}></span>,
    },
  ],
  '--epods--color-border-light': [
    {
      label: 'bluegrey-400',
      id: 'var(--epods--color-bluegrey-400)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-400)')}></span>,
    },
  ],
  '--epods--color-border-active': [
    {
      label: 'grey-0',
      id: 'var(--epods--color-grey-0)',
      before: <span style={beforeOptions('var(--epods--color-grey-0)')}></span>,
    },
  ],
  '--epods--color-border-bg': [
    {
      label: 'bluegrey-900',
      id: 'var(--epods--color-bluegrey-900)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-900)')}></span>,
    },
  ],
  '--epods--color-border-focus': [
    {
      label: 'bg-primary',
      id: 'var(--epods--color-bg-primary)',
      before: <span style={beforeOptions('var(--epods--color-bg-primary)')}></span>,
    },
  ],
  '--epods--color-bg-canvas': [
    { label: '#191f22', id: '#191f22', before: <span style={beforeOptions('#191f22')}></span> },
  ],
  '--epods--color-bg': [
    {
      label: 'bluegrey-900',
      id: 'var(--epods--color-bluegrey-900)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-900)')}></span>,
    },
  ],
  '--epods--color-bg-light': [
    { label: '#21292c', id: '#21292c', before: <span style={beforeOptions('#21292c')}></span> },
  ],
  '--epods--color-bg-transparent': [
    { label: 'transparent', id: 'transparent', before: <span style={beforeOptions('transparent')}></span> },
  ],
  '--epods--color-bg-primary': [
    {
      label: 'lightblue-100',
      id: 'var(--epods--color-lightblue-100)',
      before: <span style={beforeOptions('var(--epods--color-lightblue-100)')}></span>,
    },
  ],
  '--epods--color-bg-secondary': [
    {
      label: 'grey-600',
      id: 'var(--epods--color-grey-600)',
      before: <span style={beforeOptions('var(--epods--color-grey-600)')}></span>,
    },
  ],
  '--epods--color-bg-tertiary': [
    {
      label: 'bluegrey-900',
      id: 'var(--epods--color-bluegrey-900)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-900)')}></span>,
    },
  ],
  '--epods--color-bg-toggle': [
    {
      label: 'bluegrey-900',
      id: 'var(--epods--color-bluegrey-900)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-900)')}></span>,
    },
  ],
  '--epods--color-bg-heading': [
    { label: '#404b50', id: '#404b50', before: <span style={beforeOptions('#404b50')}></span> },
  ],
  '--epods--color-bg-inactive': [
    {
      label: 'grey-600',
      id: 'var(--epods--color-grey-600)',
      before: <span style={beforeOptions('var(--epods--color-grey-600)')}></span>,
    },
  ],
  '--epods--color-bg-inactive-boxes': [
    {
      label: 'grey-0',
      id: 'var(--epods--color-grey-0)',
      before: <span style={beforeOptions('var(--epods--color-grey-0)')}></span>,
    },
  ],
  '--epods--color-bg-overlays': [
    {
      label: 'bluegrey-100',
      id: 'var(--epods--color-bluegrey-100)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-100)')}></span>,
    },
  ],
  '--epods--color-bg-visited': [
    {
      label: 'bluegrey-900',
      id: 'var(--epods--color-bluegrey-900)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-900)')}></span>,
    },
  ],
  '--epods--color-bg-input': [
    {
      label: 'bluegrey-900',
      id: 'var(--epods--color-bluegrey-900)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-900)')}></span>,
    },
  ],
  '--epods--color-bg-input-readonly': [
    {
      label: 'bluegrey-700',
      id: 'var(--epods--color-bluegrey-700)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-700)')}></span>,
    },
  ],
  '--epods--color-bg-backdrop': [
    {
      label: 'grey-950',
      id: 'var(--epods--color-grey-950)',
      before: <span style={beforeOptions('var(--epods--color-grey-950)')}></span>,
    },
  ],
  '--epods--color-bg-info': [
    {
      label: 'bluegrey-700',
      id: 'var(--epods--color-bluegrey-700)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-700)')}></span>,
    },
  ],
  '--epods--color-bg-ds': [
    {
      label: 'grey-0',
      id: 'var(--epods--color-grey-0)',
      before: <span style={beforeOptions('var(--epods--color-grey-0)')}></span>,
    },
  ],
  '--epods--color-bg-autofill': [
    { label: '#696b58', id: '#696b58', before: <span style={beforeOptions('#696b58')}></span> },
  ],
  '--epods--color-bg-hover': [
    {
      label: 'bluegrey-800',
      id: 'var(--epods--color-bluegrey-800)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-800)')}></span>,
    },
  ],
  '--epods--color-bg-primary-hover': [
    {
      label: 'lightblue-50',
      id: 'var(--epods--color-lightblue-50)',
      before: <span style={beforeOptions('var(--epods--color-lightblue-50)')}></span>,
    },
  ],
  '--epods--color-bg-secondary-hover': [
    {
      label: 'grey-700',
      id: 'var(--epods--color-grey-700)',
      before: <span style={beforeOptions('var(--epods--color-grey-700)')}></span>,
    },
  ],
  '--epods--color-bg-tertiary-hover': [
    {
      label: 'bluegrey-800',
      id: 'var(--epods--color-bluegrey-800)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-800)')}></span>,
    },
  ],
  '--epods--color-bg-toggle-hover': [
    {
      label: 'bluegrey-700',
      id: 'var(--epods--color-bluegrey-700)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-700)')}></span>,
    },
  ],
  '--epods--color-bg-heading-hover': [
    { label: '#3a444a', id: '#3a444a', before: <span style={beforeOptions('#3a444a')}></span> },
  ],
  '--epods--color-bg-inactive-boxes-hover': [
    {
      label: 'grey-400',
      id: 'var(--epods--color-grey-400)',
      before: <span style={beforeOptions('var(--epods--color-grey-400)')}></span>,
    },
  ],
  '--epods--color-bg-active': [
    {
      label: 'bluegrey-700',
      id: 'var(--epods--color-bluegrey-700)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-700)')}></span>,
    },
  ],
  '--epods--color-bg-primary-active': [
    {
      label: 'lightblue-200',
      id: 'var(--epods--color-lightblue-200)',
      before: <span style={beforeOptions('var(--epods--color-lightblue-200)')}></span>,
    },
  ],
  '--epods--color-bg-secondary-active': [
    {
      label: 'grey-800',
      id: 'var(--epods--color-grey-800)',
      before: <span style={beforeOptions('var(--epods--color-grey-800)')}></span>,
    },
  ],
  '--epods--color-bg-tertiary-active': [
    {
      label: 'grey-900',
      id: 'var(--epods--color-bluegrey-700)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-700)')}></span>,
    },
  ],
  '--epods--color-bg-toggle-active': [
    {
      label: 'bluegrey-600',
      id: 'var(--epods--color-bluegrey-600)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-600)')}></span>,
    },
  ],
  '--epods--color-bg-highlight-active': [
    {
      label: 'lightblue-100',
      id: 'var(--epods--color-lightblue-100)',
      before: <span style={beforeOptions('var(--epods--color-lightblue-100)')}></span>,
    },
  ],
  '--epods--color-bg-primary-disabled': [
    { label: '#809cab', id: '#809cab', before: <span style={beforeOptions('#809cab')}></span> },
  ],
  '--epods--color-bg-secondary-disabled': [
    { label: '#565a5c', id: '#565a5c', before: <span style={beforeOptions('#565a5c')}></span> },
  ],
  '--epods--color-bg-tertiary-disabled': [
    {
      label: 'bluegrey-900',
      id: 'var(--epods--color-bluegrey-900)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-900)')}></span>,
    },
  ],
  '--epods--color-bg-toggle-disabled': [
    {
      label: 'bluegrey-900',
      id: 'var(--epods--color-bluegrey-900)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-900)')}></span>,
    },
  ],
  '--epods--color-bg-inactive-boxes-disabled': [
    { label: '#686e71', id: '#686e71', before: <span style={beforeOptions('#686e71')}></span> },
  ],
  '--epods--color-bg-first-elevation': [
    { label: '#2c363b', id: '#2c363b', before: <span style={beforeOptions('#2c363b')}></span> },
  ],
  '--epods--color-bg-second-elevation': [
    { label: '#2f3a40', id: '#2f3a40', before: <span style={beforeOptions('#2f3a40')}></span> },
  ],
  '--epods--color-bg-third-elevation': [
    { label: '#333e44', id: '#333e44', before: <span style={beforeOptions('#333e44')}></span> },
  ],
  '--epods--color-bg-forth-elevation': [
    { label: '#3a444a', id: '#3a444a', before: <span style={beforeOptions('#3a444a')}></span> },
  ],
  '--epods--color-bg-fifth-elevation': [
    { label: '#404b50', id: '#404b50', before: <span style={beforeOptions('#404b50')}></span> },
  ],
  '--epods--box-shadow-first-bottom': [
    {
      label: '0px 1px 2px rgba(0, 0, 0, 0.4)',
      id: '0px 1px 2px rgba(0, 0, 0, 0.4)',
      before: <span style={beforeOptions('0px 1px 2px rgba(0, 0, 0, 0.4)')}></span>,
    },
  ],
  '--epods--box-shadow-first-top': [
    {
      label: '0px -1px 2px rgba(0, 0, 0, 0.4)',
      id: '0px -1px 2px rgba(0, 0, 0, 0.4)',
      before: <span style={beforeOptions('0px -1px 2px rgba(0, 0, 0, 0.4)')}></span>,
    },
  ],
  '--epods--box-shadow-first-right': [
    {
      label: '1px 0px 2px rgba(0, 0, 0, 0.4)',
      id: '1px 0px 2px rgba(0, 0, 0, 0.4)',
      before: <span style={beforeOptions('1px 0px 2px rgba(0, 0, 0, 0.4)')}></span>,
    },
  ],
  '--epods--box-shadow-first-left': [
    {
      label: '-1px 0px 2px rgba(0, 0, 0, 0.4)',
      id: '-1px 0px 2px rgba(0, 0, 0, 0.4)',
      before: <span style={beforeOptions('-1px 0px 2px rgba(0, 0, 0, 0.4)')}></span>,
    },
  ],
  '--epods--box-shadow-second-bottom': [
    {
      label: '0px 2px 4px rgba(0, 0, 0, 0.15)',
      id: '0px 2px 4px rgba(0, 0, 0, 0.15)',
      before: <span style={beforeOptions('0px 2px 4px rgba(0, 0, 0, 0.15)')}></span>,
    },
  ],
  '--epods--box-shadow-second-top': [
    {
      label: '0px -2px 4px rgba(0, 0, 0, 0.15)',
      id: '0px -2px 4px rgba(0, 0, 0, 0.15)',
      before: <span style={beforeOptions('0px -2px 4px rgba(0, 0, 0, 0.15)')}></span>,
    },
  ],
  '--epods--box-shadow-second-right': [
    {
      label: '2px 0px 4px rgba(0, 0, 0, 0.15)',
      id: '2px 0px 4px rgba(0, 0, 0, 0.15)',
      before: <span style={beforeOptions('2px 0px 4px rgba(0, 0, 0, 0.15)')}></span>,
    },
  ],
  '--epods--box-shadow-second-left': [
    {
      label: '-2px 0px 4px rgba(0, 0, 0, 0.15)',
      id: '-2px 0px 4px rgba(0, 0, 0, 0.15)',
      before: <span style={beforeOptions('-2px 0px 4px rgba(0, 0, 0, 0.15)')}></span>,
    },
  ],
  '--epods--box-shadow-third-bottom': [
    {
      label: '0px 4px 8px rgba(0, 0, 0, 0.3)',
      id: '0px 4px 8px rgba(0, 0, 0, 0.3)',
      before: <span style={beforeOptions('0px 4px 8px rgba(0, 0, 0, 0.3)')}></span>,
    },
  ],
  '--epods--box-shadow-third-top': [
    {
      label: '0px -4px 8px rgba(0, 0, 0, 0.3)',
      id: '0px -4px 8px rgba(0, 0, 0, 0.3)',
      before: <span style={beforeOptions('0px -4px 8px rgba(0, 0, 0, 0.3)')}></span>,
    },
  ],
  '--epods--box-shadow-third-right': [
    {
      label: '4px 0px 8px rgba(0, 0, 0, 0.3)',
      id: '4px 0px 8px rgba(0, 0, 0, 0.3)',
      before: <span style={beforeOptions('4px 0px 8px rgba(0, 0, 0, 0.3)')}></span>,
    },
  ],
  '--epods--box-shadow-third-left': [
    {
      label: '-4px 0px 8px rgba(0, 0, 0, 0.3)',
      id: '-4px 0px 8px rgba(0, 0, 0, 0.3)',
      before: <span style={beforeOptions('-4px 0px 8px rgba(0, 0, 0, 0.3)')}></span>,
    },
  ],
  '--epods--box-shadow-forth-bottom': [
    {
      label: '0px 8px 16px rgba(0, 0, 0, 0.3)',
      id: '0px 8px 16px rgba(0, 0, 0, 0.3)',
      before: <span style={beforeOptions('0px 8px 16px rgba(0, 0, 0, 0.3)')}></span>,
    },
  ],
  '--epods--box-shadow-forth-top': [
    {
      label: '0px -8px 16px rgba(0, 0, 0, 0.3)',
      id: '0px -8px 16px rgba(0, 0, 0, 0.3)',
      before: <span style={beforeOptions('0px -8px 16px rgba(0, 0, 0, 0.3)')}></span>,
    },
  ],
  '--epods--box-shadow-forth-right': [
    {
      label: '8px 0px 16px rgba(0, 0, 0, 0.3)',
      id: '8px 0px 16px rgba(0, 0, 0, 0.3)',
      before: <span style={beforeOptions('8px 0px 16px rgba(0, 0, 0, 0.3)')}></span>,
    },
  ],
  '--epods--box-shadow-forth-left': [
    {
      label: '-8px 0px 16px rgba(0, 0, 0, 0.3)',
      id: '-8px 0px 16px rgba(0, 0, 0, 0.3)',
      before: <span style={beforeOptions('-8px 0px 16px rgba(0, 0, 0, 0.3)')}></span>,
    },
  ],
  '--epods--box-shadow-fifth-bottom': [
    {
      label: '0px 16px 32px rgba(0, 0, 0, 0.3)',
      id: '0px 16px 32px rgba(0, 0, 0, 0.3)',
      before: <span style={beforeOptions('0px 16px 32px rgba(0, 0, 0, 0.3)')}></span>,
    },
  ],
  '--epods--box-shadow-fifth-top': [
    {
      label: '0px -16px 32px rgba(0, 0, 0, 0.3)',
      id: '0px -16px 32px rgba(0, 0, 0, 0.3)',
      before: <span style={beforeOptions('0px -16px 32px rgba(0, 0, 0, 0.3)')}></span>,
    },
  ],
  '--epods--box-shadow-fifth-right': [
    {
      label: '16px 0px 32px rgba(0, 0, 0, 0.3)',
      id: '16px 0px 32px rgba(0, 0, 0, 0.3)',
      before: <span style={beforeOptions('16px 0px 32px rgba(0, 0, 0, 0.3)')}></span>,
    },
  ],
  '--epods--box-shadow-fifth-left': [
    {
      label: '-16px 0px 32px rgba(0, 0, 0, 0.3)',
      id: '-16px 0px 32px rgba(0, 0, 0, 0.3)',
      before: <span style={beforeOptions('-16px 0px 32px rgba(0, 0, 0, 0.3)')}></span>,
    },
  ],
  '--epods--color-signal-success-bg': [
    { label: '#435046', id: '#435046', before: <span style={beforeOptions('#435046')}></span> },
  ],
  '--epods--color-signal-success-border': [
    {
      label: 'lightgreen-300',
      id: 'var(--epods--color-lightgreen-300)',
      before: <span style={beforeOptions('var(--epods--color-lightgreen-300)')}></span>,
    },
  ],
  '--epods--color-signal-success-text': [
    {
      label: 'lightgreen-100',
      id: 'var(--epods--color-lightgreen-100)',
      before: <span style={beforeOptions('var(--epods--color-lightgreen-100)')}></span>,
    },
  ],
  '--epods--color-signal-success-icon': [
    {
      label: 'lightgreen-300',
      id: 'var(--epods--color-lightgreen-300)',
      before: <span style={beforeOptions('var(--epods--color-lightgreen-300)')}></span>,
    },
  ],
  '--epods--color-signal-warning-bg': [
    { label: '#604d41', id: '#604d41', before: <span style={beforeOptions('#604d41')}></span> },
  ],
  '--epods--color-signal-warning-border': [
    {
      label: 'orange-300',
      id: 'var(--epods--color-orange-300)',
      before: <span style={beforeOptions('var(--epods--color-orange-300)')}></span>,
    },
  ],
  '--epods--color-signal-warning-text': [
    {
      label: 'orange-100',
      id: 'var(--epods--color-orange-100)',
      before: <span style={beforeOptions('var(--epods--color-orange-100)')}></span>,
    },
  ],
  '--epods--color-signal-warning-icon': [
    {
      label: 'orange-300',
      id: 'var(--epods--color-orange-300)',
      before: <span style={beforeOptions('var(--epods--color-orange-300)')}></span>,
    },
  ],
  '--epods--color-signal-error-bg': [
    { label: '#574040', id: '#574040', before: <span style={beforeOptions('#574040')}></span> },
  ],
  '--epods--color-signal-error-border': [
    {
      label: 'red-300',
      id: 'var(--epods--color-red-300)',
      before: <span style={beforeOptions('var(--epods--color-red-300)')}></span>,
    },
  ],
  '--epods--color-signal-error-text': [
    {
      label: 'red-100',
      id: 'var(--epods--color-red-100)',
      before: <span style={beforeOptions('var(--epods--color-red-100)')}></span>,
    },
  ],
  '--epods--color-signal-error-icon': [
    {
      label: 'red-300',
      id: 'var(--epods--color-red-300)',
      before: <span style={beforeOptions('var(--epods--color-red-300)')}></span>,
    },
  ],
  '--epods--color-signal-info-bg': [
    { label: '#3b4a5d', id: '#3b4a5d', before: <span style={beforeOptions('#3b4a5d')}></span> },
  ],
  '--epods--color-signal-info-border': [
    {
      label: 'blue-300',
      id: 'var(--epods--color-blue-300)',
      before: <span style={beforeOptions('var(--epods--color-blue-300)')}></span>,
    },
  ],
  '--epods--color-signal-info-text': [
    {
      label: 'blue-100',
      id: 'var(--epods--color-blue-100)',
      before: <span style={beforeOptions('var(--epods--color-blue-100)')}></span>,
    },
  ],
  '--epods--color-signal-info-icon': [
    {
      label: 'blue-300);   ',
      id: 'var(--epods--color-blue-300);   ',
      before: <span style={beforeOptions('var(--epods--color-blue-300);   ')}></span>,
    },
  ],
  '--epods--color-signal-neutral-border': [
    {
      label: 'bluegrey-200',
      id: 'var(--epods--color-bluegrey-200)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-200)')}></span>,
    },
  ],
  '--epods--color-text-button': [
    {
      label: 'grey-950',
      id: 'var(--epods--color-grey-950)',
      before: <span style={beforeOptions('var(--epods--color-grey-950)')}></span>,
    },
  ],
  '--epods--color-text-button-secondary': [
    {
      label: 'grey-0',
      id: 'var(--epods--color-grey-0)',
      before: <span style={beforeOptions('var(--epods--color-grey-0)')}></span>,
    },
  ],
  '--epods--color-text-button-secondary-hover': [
    {
      label: 'grey-0',
      id: 'var(--epods--color-grey-0)',
      before: <span style={beforeOptions('var(--epods--color-grey-0)')}></span>,
    },
  ],
  '--epods--color-text-button-secondary-active': [
    {
      label: 'grey-0',
      id: 'var(--epods--color-grey-0)',
      before: <span style={beforeOptions('var(--epods--color-grey-0)')}></span>,
    },
  ],
  '--epods--color-text-button-secondary-disabled': [
    {
      label: 'grey-400',
      id: 'var(--epods--color-grey-400)',
      before: <span style={beforeOptions('var(--epods--color-grey-400)')}></span>,
    },
  ],
  '--epods--color-text-button-tertiary': [
    {
      label: 'grey-0',
      id: 'var(--epods--color-grey-0)',
      before: <span style={beforeOptions('var(--epods--color-grey-0)')}></span>,
    },
  ],
  '--epods--color-text-button-tertiary-hover': [
    {
      label: 'grey-0',
      id: 'var(--epods--color-grey-0)',
      before: <span style={beforeOptions('var(--epods--color-grey-0)')}></span>,
    },
  ],
  '--epods--color-text-button-tertiary-active': [
    {
      label: 'grey-0',
      id: 'var(--epods--color-grey-0)',
      before: <span style={beforeOptions('var(--epods--color-grey-0)')}></span>,
    },
  ],
  '--epods--color-text-button-tertiary-disabled': [
    {
      label: 'grey-400',
      id: 'var(--epods--color-grey-400)',
      before: <span style={beforeOptions('var(--epods--color-grey-400)')}></span>,
    },
  ],
  '--epods--color-text-button-toggle': [
    {
      label: 'grey-0',
      id: 'var(--epods--color-grey-0)',
      before: <span style={beforeOptions('var(--epods--color-grey-0)')}></span>,
    },
  ],
  '--epods--color-text-button-toggle-hover': [
    {
      label: 'grey-0',
      id: 'var(--epods--color-grey-0)',
      before: <span style={beforeOptions('var(--epods--color-grey-0)')}></span>,
    },
  ],
  '--epods--color-text-button-toggle-active': [
    {
      label: 'grey-0',
      id: 'var(--epods--color-grey-0)',
      before: <span style={beforeOptions('var(--epods--color-grey-0)')}></span>,
    },
  ],
  '--epods--color-text-button-toggle-disabled': [
    {
      label: 'grey-400',
      id: 'var(--epods--color-grey-400)',
      before: <span style={beforeOptions('var(--epods--color-grey-400)')}></span>,
    },
  ],
  '--epods--color-bg-badge-red': [
    {
      label: 'red-200',
      id: 'var(--epods--color-red-200)',
      before: <span style={beforeOptions('var(--epods--color-red-200)')}></span>,
    },
  ],
  '--epods--color-bg-badge-green': [
    {
      label: 'lightgreen-200',
      id: 'var(--epods--color-lightgreen-200)',
      before: <span style={beforeOptions('var(--epods--color-lightgreen-200)')}></span>,
    },
  ],
  '--epods--color-bg-badge-blue': [
    {
      label: 'lightblue-100',
      id: 'var(--epods--color-lightblue-100)',
      before: <span style={beforeOptions('var(--epods--color-lightblue-100)')}></span>,
    },
  ],
  '--epods--color-bg-badge-grey': [
    {
      label: 'bluegrey-500',
      id: 'var(--epods--color-bluegrey-500)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-500)')}></span>,
    },
  ],
  '--epods--color-bg-badge-red-disabled': [
    {
      label: 'red-100',
      id: 'var(--epods--color-red-100)',
      before: <span style={beforeOptions('var(--epods--color-red-100)')}></span>,
    },
  ],
  '--epods--color-bg-badge-grey-disabled': [
    { label: '#4b5e6b', id: '#4b5e6b', before: <span style={beforeOptions('#4b5e6b')}></span> },
  ],
  '--epods--color-bg-badge-green-disabled': [
    {
      label: 'lightgreen-100',
      id: 'var(--epods--color-lightgreen-100)',
      before: <span style={beforeOptions('var(--epods--color-lightgreen-100)')}></span>,
    },
  ],
  '--epods--color-bg-badge-blue-disabled': [
    {
      label: 'bg-primary-disabled',
      id: 'var(--epods--color-bg-primary-disabled)',
      before: <span style={beforeOptions('var(--epods--color-bg-primary-disabled)')}></span>,
    },
  ],
  '--epods--color-text-badge-red': [
    {
      label: 'grey-950',
      id: 'var(--epods--color-grey-950)',
      before: <span style={beforeOptions('var(--epods--color-grey-950)')}></span>,
    },
  ],
  '--epods--color-text-badge-green': [
    {
      label: 'grey-950',
      id: 'var(--epods--color-grey-950)',
      before: <span style={beforeOptions('var(--epods--color-grey-950)')}></span>,
    },
  ],
  '--epods--color-text-badge-blue': [
    {
      label: 'grey-950',
      id: 'var(--epods--color-grey-950)',
      before: <span style={beforeOptions('var(--epods--color-grey-950)')}></span>,
    },
  ],
  '--epods--color-text-badge-grey': [
    {
      label: 'grey-0',
      id: 'var(--epods--color-grey-0)',
      before: <span style={beforeOptions('var(--epods--color-grey-0)')}></span>,
    },
  ],
  '--epods--color-text-badge-red-disabled': [
    {
      label: 'grey-400',
      id: 'var(--epods--color-grey-400)',
      before: <span style={beforeOptions('var(--epods--color-grey-400)')}></span>,
    },
  ],
  '--epods--color-text-badge-grey-disabled': [
    {
      label: 'grey-400',
      id: 'var(--epods--color-grey-400)',
      before: <span style={beforeOptions('var(--epods--color-grey-400)')}></span>,
    },
  ],
  '--epods--color-text-badge-green-disabled': [
    {
      label: 'grey-400',
      id: 'var(--epods--color-grey-400)',
      before: <span style={beforeOptions('var(--epods--color-grey-400)')}></span>,
    },
  ],
  '--epods--color-text-badge-blue-disabled': [
    {
      label: 'grey-400',
      id: 'var(--epods--color-grey-400)',
      before: <span style={beforeOptions('var(--epods--color-grey-400)')}></span>,
    },
  ],
  '--epods--color-border-badge-red': [
    {
      label: 'bluegrey-900',
      id: 'var(--epods--color-bluegrey-900)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-900)')}></span>,
    },
  ],
  '--epods--color-border-badge-grey': [
    {
      label: 'bluegrey-500',
      id: 'var(--epods--color-bluegrey-500)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-500)')}></span>,
    },
  ],
  '--epods--color-border-badge-green': [
    {
      label: 'bluegrey-900',
      id: 'var(--epods--color-bluegrey-900)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-900)')}></span>,
    },
  ],
  '--epods--color-border-badge-blue': [
    {
      label: 'bluegrey-900',
      id: 'var(--epods--color-bluegrey-900)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-900)')}></span>,
    },
  ],
  '--epods--color-border-badge-red-disabled': [
    {
      label: 'bluegrey-900',
      id: 'var(--epods--color-bluegrey-900)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-900)')}></span>,
    },
  ],
  '--epods--color-border-badge-grey-disabled': [
    {
      label: 'bluegrey-400',
      id: 'var(--epods--color-bluegrey-400)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-400)')}></span>,
    },
  ],
  '--epods--color-border-badge-green-disabled': [
    {
      label: 'bluegrey-900',
      id: 'var(--epods--color-bluegrey-900)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-900)')}></span>,
    },
  ],
  '--epods--color-border-badge-blue-disabled': [
    {
      label: 'bluegrey-900',
      id: 'var(--epods--color-bluegrey-900)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-900)')}></span>,
    },
  ],
  '--epods--skeleton-background': [
    {
      label: 'linear-gradient(99deg, #657d88 0%, #546e7a 100%)',
      id: 'linear-gradient(99deg, #657d88 0%, #546e7a 100%)',
      before: <span style={beforeOptions('linear-gradient(99deg, #657d88 0%, #546e7a 100%)')}></span>,
    },
  ],
  '--epods--skeleton-background-animation': [
    { label: '#546e7a', id: '#546e7a', before: <span style={beforeOptions('#546e7a')}></span> },
  ],
  '--epods--skeleton-background-animation-stripe': [
    { label: '#657d88', id: '#657d88', before: <span style={beforeOptions('#657d88')}></span> },
  ],
  '--epods--color-btn-link-hover': [
    {
      label: 'lightblue-100',
      id: 'var(--epods--color-lightblue-100)',
      before: <span style={beforeOptions('var(--epods--color-lightblue-100)')}></span>,
    },
  ],
  '--epods--color-btn-link-active': [
    {
      label: 'lightblue-50',
      id: 'var(--epods--color-lightblue-50)',
      before: <span style={beforeOptions('var(--epods--color-lightblue-50)')}></span>,
    },
  ],
  '--epods--color-btn-link-disabled': [
    {
      label: 'bluegrey-200',
      id: 'var(--epods--color-bluegrey-200)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-200)')}></span>,
    },
  ],
  '--epods--color-link-text': [
    {
      label: 'lightblue-100',
      id: 'var(--epods--color-lightblue-100)',
      before: <span style={beforeOptions('var(--epods--color-lightblue-100)')}></span>,
    },
  ],
  '--epods--color-link-text-hover': [
    {
      label: 'lightblue-100',
      id: 'var(--epods--color-lightblue-100)',
      before: <span style={beforeOptions('var(--epods--color-lightblue-100)')}></span>,
    },
  ],
  '--epods--color-link-text-active': [
    {
      label: 'lightblue-50',
      id: 'var(--epods--color-lightblue-50)',
      before: <span style={beforeOptions('var(--epods--color-lightblue-50)')}></span>,
    },
  ],
  '--epods--color-link-text-visited': [
    {
      label: 'deeppurple-100',
      id: 'var(--epods--color-deeppurple-100)',
      before: <span style={beforeOptions('var(--epods--color-deeppurple-100)')}></span>,
    },
  ],
  '--epods--color-link-text-disabled': [
    {
      label: 'bluegrey-200',
      id: 'var(--epods--color-bluegrey-200)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-200)')}></span>,
    },
  ],
  '--epods--color-text-tab': [
    {
      label: 'grey-0',
      id: 'var(--epods--color-grey-0)',
      before: <span style={beforeOptions('var(--epods--color-grey-0)')}></span>,
    },
  ],
  '--epods--color-text-tab-hover': [
    {
      label: 'bluegrey-200',
      id: 'var(--epods--color-bluegrey-200)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-200)')}></span>,
    },
  ],
  '--epods--color-text-tab-disabled': [
    {
      label: 'grey-400',
      id: 'var(--epods--color-grey-400)',
      before: <span style={beforeOptions('var(--epods--color-grey-400)')}></span>,
    },
  ],
  '--epods--color-bg-tag-indigo': [
    {
      label: 'indigo-200',
      id: 'var(--epods--color-indigo-200)',
      before: <span style={beforeOptions('var(--epods--color-indigo-200)')}></span>,
    },
  ],
  '--epods--color-bg-tag-cyan': [
    {
      label: 'cyan-200',
      id: 'var(--epods--color-cyan-200)',
      before: <span style={beforeOptions('var(--epods--color-cyan-200)')}></span>,
    },
  ],
  '--epods--color-bg-tag-bluegrey': [
    {
      label: 'bluegrey-200',
      id: 'var(--epods--color-bluegrey-200)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-200)')}></span>,
    },
  ],
  '--epods--color-bg-tag-outline': [
    {
      label: 'bluegrey-900',
      id: 'var(--epods--color-bluegrey-900)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-900)')}></span>,
    },
  ],
  '--epods--color-bg-tag-indigo-hover': [
    {
      label: 'indigo-300',
      id: 'var(--epods--color-indigo-300)',
      before: <span style={beforeOptions('var(--epods--color-indigo-300)')}></span>,
    },
  ],
  '--epods--color-bg-tag-cyan-hover': [
    {
      label: 'cyan-300',
      id: 'var(--epods--color-cyan-300)',
      before: <span style={beforeOptions('var(--epods--color-cyan-300)')}></span>,
    },
  ],
  '--epods--color-bg-tag-bluegrey-hover': [
    {
      label: 'bluegrey-300',
      id: 'var(--epods--color-bluegrey-300)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-300)')}></span>,
    },
  ],
  '--epods--color-bg-tag-outline-hover': [
    {
      label: 'bluegrey-800',
      id: 'var(--epods--color-bluegrey-800)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-800)')}></span>,
    },
  ],
  '--epods--color-bg-tag-indigo-active': [
    {
      label: 'indigo-400',
      id: 'var(--epods--color-indigo-400)',
      before: <span style={beforeOptions('var(--epods--color-indigo-400)')}></span>,
    },
  ],
  '--epods--color-bg-tag-cyan-active': [
    {
      label: 'cyan-400',
      id: 'var(--epods--color-cyan-400)',
      before: <span style={beforeOptions('var(--epods--color-cyan-400)')}></span>,
    },
  ],
  '--epods--color-bg-tag-bluegrey-active': [
    {
      label: 'bluegrey-400',
      id: 'var(--epods--color-bluegrey-400)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-400)')}></span>,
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
      label: 'bg-secondary-disabled',
      id: 'var(--epods--color-bg-secondary-disabled)',
      before: <span style={beforeOptions('var(--epods--color-bg-secondary-disabled)')}></span>,
    },
  ],
  '--epods--color-bg-tag-outline-disabled': [
    {
      label: 'bluegrey-900',
      id: 'var(--epods--color-bluegrey-900)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-900)')}></span>,
    },
  ],
  '--epods--color-text-tag': [
    {
      label: 'grey-950',
      id: 'var(--epods--color-grey-950)',
      before: <span style={beforeOptions('var(--epods--color-grey-950)')}></span>,
    },
  ],
  '--epods--color-text-tag-outline': [
    {
      label: 'grey-0',
      id: 'var(--epods--color-grey-0)',
      before: <span style={beforeOptions('var(--epods--color-grey-0)')}></span>,
    },
  ],
  '--epods--color-text-tag-disabled': [
    {
      label: 'grey-950',
      id: 'var(--epods--color-grey-950)',
      before: <span style={beforeOptions('var(--epods--color-grey-950)')}></span>,
    },
  ],
  '--epods--color-text-tag-outline-disabled': [
    {
      label: 'grey-400',
      id: 'var(--epods--color-grey-400)',
      before: <span style={beforeOptions('var(--epods--color-grey-400)')}></span>,
    },
  ],
  '--epods--color-border-tag': [
    {
      label: 'bluegrey-900',
      id: 'var(--epods--color-bluegrey-900)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-900)')}></span>,
    },
  ],
  '--epods--color-border-tag-outline': [
    {
      label: 'grey-0',
      id: 'var(--epods--color-grey-0)',
      before: <span style={beforeOptions('var(--epods--color-grey-0)')}></span>,
    },
  ],
  '--epods--color-border-tag-disabled': [
    {
      label: 'bluegrey-900',
      id: 'var(--epods--color-bluegrey-900)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-900)')}></span>,
    },
  ],
  '--epods--color-border-tag-outline-disabled': [
    {
      label: 'grey-400',
      id: 'var(--epods--color-grey-400)',
      before: <span style={beforeOptions('var(--epods--color-grey-400)')}></span>,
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
      label: 'grey-500',
      id: 'var(--epods--color-grey-500)',
      before: <span style={beforeOptions('var(--epods--color-grey-500)')}></span>,
    },
  ],
  '--epods--color-bg-toggle-off-hover': [
    {
      label: 'grey-400',
      id: 'var(--epods--color-grey-400)',
      before: <span style={beforeOptions('var(--epods--color-grey-400)')}></span>,
    },
  ],
  '--epods--color-bg-toggle-off-disabled': [
    { label: '#686e71', id: '#686e71', before: <span style={beforeOptions('#686e71')}></span> },
  ],
  '--epods--color-bg-toggle-error': [
    {
      label: 'red-300',
      id: 'var(--epods--color-red-300)',
      before: <span style={beforeOptions('var(--epods--color-red-300)')}></span>,
    },
  ],
  '--epods--color-bg-toggle-error-hover': [
    {
      label: 'red-200',
      id: 'var(--epods--color-red-200)',
      before: <span style={beforeOptions('var(--epods--color-red-200)')}></span>,
    },
  ],
  '--epods--color-bg-scroll': [
    {
      label: 'grey-400',
      id: 'var(--epods--color-grey-400)',
      before: <span style={beforeOptions('var(--epods--color-grey-400)')}></span>,
    },
  ],
  '--epods--closebutton-size': [{ label: '24px', id: '24px', before: <span style={beforeOptions('24px')}></span> }],
};
