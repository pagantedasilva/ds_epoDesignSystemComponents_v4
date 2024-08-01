import React, { useState } from 'react';
import { Dropdown } from '../../Components/Dropdown';
import { FormControl } from '../../Components/Form-control';

export const _variables = {
  '--epods--color-text-primary': 'var(--epods--color-grey-950)',
  '--epods--color-text-secondary': 'var(--epods--color-grey-600)',
  '--epods--color-text-disabled': 'var(--epods--color-grey-600)',
  '--epods--color-text-primary-action': 'var(--epods--color-blue-a-700)',
  '--epods--color-text-inverted': 'var(--epods--color-grey-0)',
  '--epods--color-text-ds-blue': 'var(--epods--color-bluegrey-500)',
  '--epods--color-text-ds-dark': 'var(--epods--color-bluegrey-800)',
  '--epods--color-border': 'var(--epods--color-bluegrey-500)',
  '--epods--color-border-light': 'var(--epods--color-bluegrey-100); /* CUSTOM *',
  '--epods--color-border-active': 'var(--epods--color-bluegrey-950)',
  '--epods--color-border-bg': 'var(--epods--color-grey-0)',
  '--epods--color-border-focus': 'var(--epods--color-blue-a-700); /* var(--epods--color-cyan-a-400); *',
  '--epods--color-bg-canvas': 'var(--epods--color-grey-100)',
  '--epods--color-bg': 'var(--epods--color-grey-0)',
  '--epods--color-bg-light': 'var(--epods--color-grey-50); //NEW TABLE STRIPPE',
  '--epods--color-bg-transparent': 'transparent',
  '--epods--color-bg-first-elevation': 'var(--epods--color-grey-0)',
  '--epods--color-bg-second-elevation': 'var(--epods--color-grey-0)',
  '--epods--color-bg-third-elevation': 'var(--epods--color-grey-0)',
  '--epods--color-bg-forth-elevation': 'var(--epods--color-grey-0)',
  '--epods--color-bg-fifth-elevation': 'var(--epods--color-grey-0)',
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
  '--epods--color-bg-hover': 'var(--epods--color-bluegrey-50)',
  '--epods--color-bg-primary-hover': 'var(--epods--color-blue-700)',
  '--epods--color-bg-secondary-hover': 'var(--epods--color-grey-100)',
  '--epods--color-bg-tertiary-hover': 'var(--epods--color-bluegrey-50)',
  '--epods--color-bg-toggle-hover': 'var(--epods--color-bluegrey-100)',
  '--epods--color-bg-heading-hover': 'var(--epods--color-bluegrey-50)',
  '--epods--color-bg-inactive-boxes-hover': 'var(--epods--color-bluegrey-100)',
  '--epods--color-bg-active': 'var(--epods--color-blue-50)',
  '--epods--color-bg-primary-active': 'var(--epods--color-blue-900)',
  '--epods--color-bg-secondary-active': 'var(--epods--color-bluegrey-200)',
  '--epods--color-bg-tertiary-active': 'var(--epods--color-bluegrey-100)',
  '--epods--color-bg-toggle-active': 'var(--epods--color-blue-50)',
  '--epods--color-bg-highlight-active': 'var(--epods--color-blue-a-100)',
  '--epods--color-bg-primary-disabled': 'var(--epods--color-blue-100)',
  '--epods--color-bg-secondary-disabled': 'var(--epods--color-grey-0)',
  '--epods--color-bg-tertiary-disabled': 'var(--epods--color-grey-0)',
  '--epods--color-bg-toggle-disabled': 'var(--epods--color-grey-0)',
  '--epods--color-bg-inactive-boxes-disabled': 'var(--epods--color-bluegrey-50)',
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
  '--epods--color-text-button': 'var(--epods--color-grey-0)',
  '--epods--color-text-button-secondary': 'var(--epods--color-bluegrey-600)',
  '--epods--color-text-button-secondary-hover': 'var(--epods--color-bluegrey-700); // NE',
  '--epods--color-text-button-secondary-active': 'var(--epods--color-bluegrey-800)',
  '--epods--color-text-button-secondary-disabled': 'var(--epods--color-bluegrey-200)',
  '--epods--color-text-button-tertiary': 'var(--epods--color-bluegrey-600)',
  '--epods--color-text-button-tertiary-hover': 'var(--epods--color-bluegrey-600)',
  '--epods--color-text-button-tertiary-active': 'var(--epods--color-bluegrey-700)',
  '--epods--color-text-button-toggle-hover': 'var(--epods--color-bluegrey-700)',
  '--epods--color-text-button-toggle-active': 'var(--epods--color-blue-a-700)',
  '--epods--color-text-button-tertiary-disabled': 'var(--epods--color-bluegrey-200); // also for toggl',
  '--epods--color-bg-badge-red': 'var(--epods--color-red-900)',
  '--epods--color-bg-badge-grey': 'var(--epods--color-bluegrey-50)',
  '--epods--color-bg-badge-green': 'var(--epods--color-lightgreen-800)',
  '--epods--color-bg-badge-red-disable': 'var(--epods--color-red-100)',
  '--epods--color-bg-badge-grey-disable': 'var(--epods--color-grey-100)',
  '--epods--color-bg-badge-green-disable': 'var(--epods--color-lightgreen-50)',
  '--epods--color-text-badge-red': 'var(--epods--color-grey-0)',
  '--epods--color-text-badge-grey': 'var(--epods--color-bluegrey-600)',
  '--epods--color-text-badge-green': 'var(--epods--color-grey-0)',
  '--epods--color-text-badge-red-disabled': 'var(--epods--color-grey-0)',
  '--epods--color-text-badge-grey-disabled': 'var(--epods--color-bluegrey-200)',
  '--epods--color-text-badge-green-disabled': 'var(--epods--color-grey-0)',
  '--epods--skeleton-background': 'linear-gradient',
  '--epods--skeleton-background-animation': 'var(--epods--color-grey-200)',
  '--epods--skeleton-background-animation-stripe': 'var(--epods--color-grey-100)',
  '--epods--color-btn-link-hover': 'var(--epods--color-blue-800)',
  '--epods--color-btn-link-active': 'var(--epods--color-blue-900)',
  '--epods--color-btn-link-disabled': 'var(--epods--color-blue-200)',
  '--epods--color-link-text': 'var(--epods--color-blue-800)',
  '--epods--color-link-text-hover': 'var(--epods--color-blue-800)',
  '--epods--color-link-text-active': 'var(--epods--color-blue-900)',
  '--epods--color-link-text-visited': 'var(--epods--color-deeppurple-400)',
  '--epods--color-link-text-disabled': 'var(--epods--color-blue-200)',
  '--epods--color-text-tab': 'var(--epods--color-bluegrey-600)',
  '--epods--color-text-tab-hover': 'var(--epods--color-bluegrey-900)',
  '--epods--color-text-tab-disabled': 'var(--epods--color-grey-500)',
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
  '--epods--color-bg-spinner': 'var(--epods--color-bg-primary)',
  '--epods--color-bg-spinner-warning': 'var(--epods--color-signal-warning-icon)',
  '--epods--color-bg-spinner-validated': 'var(--epods--color-signal-success-icon)',
  '--epods--color-bg-spinner-error': 'var(--epods--color-signal-error-icon)',
  '--epods--color-bg-spinner-track': 'var(--epods--color-grey-200)',
  '--epods--color-bg-spinner-track-warning': 'var(--epods--color-signal-warning-bg)',
  '--epods--color-bg-spinner-track-validated': 'var(--epods--color-signal-success-bg)',
  '--epods--color-bg-spinner-track-error': 'var(--epods--color-signal-error-bg)',
  '--epods--color-bg-toggle-off': 'var(--epods--color-grey-600)',
  '--epods--color-bg-toggle-off-hover': 'var(--epods--color-grey-500)',
  '--epods--color-bg-toggle-off-disabled': 'var(--epods--color-grey-300)',
  '--epods--color-bg-toggle-error': 'var(--epods--color-deeporange-700)',
  '--epods--color-bg-toggle-error-hover': 'var(--epods--color-deeporange-600)',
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
  '--epods--color-bg-scroll': 'var(--epods--color-grey-400)',
  '--epods--color-brand-dark': 'var(--epods--color-bluegrey-500)',
  '--epods--color-white': 'var(--epods--color-grey-0)',
  '--epods--color-background-btn-primary-active': 'var(--epods--color-bg-primary-active)',
  '--epods--color-btn-primary-disabled': 'var(--epods--color-bg-primary-disabled)',
  '--epods--color-background-btn-outline-hover': '#38576e',
  '--epods--item-hover': 'var(--epods--color-bluegrey-50)',
};

export const _variablesState = (dVariables: any) => {
  //console.log("variaaaaableeeess ::", dVariables["--epods--color-text-primary"]);
  //return {};
  return {
    height: '100vh',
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
    '--epods--color-text-button-toggle-hover':
      dVariables['--epods--color-text-button-toggle-hover'] &&
      dVariables['--epods--color-text-button-toggle-hover'][0].id,
    '--epods--color-text-button-toggle-active':
      dVariables['--epods--color-text-button-toggle-active'] &&
      dVariables['--epods--color-text-button-toggle-active'][0].id,
    '--epods--color-text-button-tertiary-disabled':
      dVariables['--epods--color-text-button-tertiary-disabled'] &&
      dVariables['--epods--color-text-button-tertiary-disabled'][0].id,
    '--epods--color-bg-badge-red':
      dVariables['--epods--color-bg-badge-red'] && dVariables['--epods--color-bg-badge-red'][0].id,
    '--epods--color-bg-badge-grey':
      dVariables['--epods--color-bg-badge-grey'] && dVariables['--epods--color-bg-badge-grey'][0].id,
    '--epods--color-bg-badge-green':
      dVariables['--epods--color-bg-badge-green'] && dVariables['--epods--color-bg-badge-green'][0].id,
    '--epods--color-bg-badge-red-disable':
      dVariables['--epods--color-bg-badge-red-disable'] && dVariables['--epods--color-bg-badge-red-disable'][0].id,
    '--epods--color-bg-badge-grey-disable':
      dVariables['--epods--color-bg-badge-grey-disable'] && dVariables['--epods--color-bg-badge-grey-disable'][0].id,
    '--epods--color-bg-badge-green-disable':
      dVariables['--epods--color-bg-badge-green-disable'] && dVariables['--epods--color-bg-badge-green-disable'][0].id,
    '--epods--color-text-badge-red':
      dVariables['--epods--color-text-badge-red'] && dVariables['--epods--color-text-badge-red'][0].id,
    '--epods--color-text-badge-grey':
      dVariables['--epods--color-text-badge-grey'] && dVariables['--epods--color-text-badge-grey'][0].id,
    '--epods--color-text-badge-green':
      dVariables['--epods--color-text-badge-green'] && dVariables['--epods--color-text-badge-green'][0].id,
    '--epods--color-text-badge-red-disabled':
      dVariables['--epods--color-text-badge-red-disabled'] &&
      dVariables['--epods--color-text-badge-red-disabled'][0].id,
    '--epods--color-text-badge-grey-disabled':
      dVariables['--epods--color-text-badge-grey-disabled'] &&
      dVariables['--epods--color-text-badge-grey-disabled'][0].id,
    '--epods--color-text-badge-green-disabled':
      dVariables['--epods--color-text-badge-green-disabled'] &&
      dVariables['--epods--color-text-badge-green-disabled'][0].id,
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
    '--epods--color-brand-dark':
      dVariables['--epods--color-brand-dark'] && dVariables['--epods--color-brand-dark'][0].id,
    '--epods--color-white': dVariables['--epods--color-white'] && dVariables['--epods--color-white'][0].id,
    '--epods--color-background-btn-primary-active':
      dVariables['--epods--color-background-btn-primary-active'] &&
      dVariables['--epods--color-background-btn-primary-active'][0].id,
    '--epods--color-btn-primary-disabled':
      dVariables['--epods--color-btn-primary-disabled'] && dVariables['--epods--color-btn-primary-disabled'][0].id,
    '--epods--color-background-btn-outline-hover':
      dVariables['--epods--color-background-btn-outline-hover'] &&
      dVariables['--epods--color-background-btn-outline-hover'][0].id,
    '--epods--item-hover': dVariables['--epods--item-hover'] && dVariables['--epods--item-hover'][0].id,
  };
};

const beforeOptions = (color: string) => {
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

export const _colorOptions = [
  /*Red*/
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

  /*Pink*/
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

  /*Purple*/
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

  /*DeepPurple*/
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

  /*Indigo*/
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

  /*Blue*/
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

  /*Light Blue*/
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

  /*Cyan*/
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

  /*Teal*/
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

  /*Green*/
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

  /*Light Green*/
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

  /*Lime*/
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

  /*Yellow*/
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

  /*Amber*/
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

  /*Orange*/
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

  /*Deep Orange*/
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

  /*Brown*/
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

  /*Grey*/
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

  /*Blue Grey*/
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
];

export const _colorOptionsCtrl = {
  /*Red*/
  '--epods--color-red-50': { label: 'red-50', id: '#ffebee', before: <span style={beforeOptions('#ffebee')}></span> },
  '--epods--color-red-100': { label: 'red-100', id: '#ffcdd2', before: <span style={beforeOptions('#ffcdd2')}></span> },
  '--epods--color-red-200': { label: 'red-200', id: '#ef9a9a', before: <span style={beforeOptions('#ef9a9a')}></span> },
  '--epods--color-red-300': { label: 'red-300', id: '#e57373', before: <span style={beforeOptions('#e57373')}></span> },
  '--epods--color-red-400': { label: 'red-400', id: '#ef5350', before: <span style={beforeOptions('#ef5350')}></span> },
  '--epods--color-red-500': { label: 'red-500', id: '#f44336', before: <span style={beforeOptions('#f44336')}></span> },
  '--epods--color-red-600': { label: 'red-600', id: '#e53935', before: <span style={beforeOptions('#e53935')}></span> },
  '--epods--color-red-700': { label: 'red-700', id: '#d32f2f', before: <span style={beforeOptions('#d32f2f')}></span> },
  '--epods--color-red-800': { label: 'red-800', id: '#c62828', before: <span style={beforeOptions('#c62828')}></span> },
  '--epods--color-red-900': { label: 'red-900', id: '#be0f05', before: <span style={beforeOptions('#be0f05')}></span> },
  '--epods--color-red-a-100': {
    label: 'red-a-100',
    id: '#ff8a80',
    before: <span style={beforeOptions('#ff8a80')}></span>,
  },
  '--epods--color-red-a-200': {
    label: 'red-a-200',
    id: '#ff5252',
    before: <span style={beforeOptions('#ff5252')}></span>,
  },
  '--epods--color-red-a-400': {
    label: 'red-a-400',
    id: '#ff1744',
    before: <span style={beforeOptions('#ff1744')}></span>,
  },
  '--epods--color-red-a-700': {
    label: 'red-a-700',
    id: '#d50000',
    before: <span style={beforeOptions('#d50000')}></span>,
  },

  /*Pink*/
  '--epods--color-pink-50': { label: 'pink-50', id: '#fce4ec', before: <span style={beforeOptions('#fce4ec')}></span> },
  '--epods--color-pink-100': {
    label: 'pink-100',
    id: '#f8bbd0',
    before: <span style={beforeOptions('#f8bbd0')}></span>,
  },
  '--epods--color-pink-200': {
    label: 'pink-200',
    id: '#f48fb1',
    before: <span style={beforeOptions('#f48fb1')}></span>,
  },
  '--epods--color-pink-300': {
    label: 'pink-300',
    id: '#f06292',
    before: <span style={beforeOptions('#f06292')}></span>,
  },
  '--epods--color-pink-400': {
    label: 'pink-400',
    id: '#ec407a',
    before: <span style={beforeOptions('#ec407a')}></span>,
  },
  '--epods--color-pink-500': {
    label: 'pink-500',
    id: '#e91e63',
    before: <span style={beforeOptions('#e91e63')}></span>,
  },
  '--epods--color-pink-600': {
    label: 'pink-600',
    id: '#d81b60',
    before: <span style={beforeOptions('#d81b60')}></span>,
  },
  '--epods--color-pink-700': {
    label: 'pink-700',
    id: '#c2185b',
    before: <span style={beforeOptions('#c2185b')}></span>,
  },
  '--epods--color-pink-800': {
    label: 'pink-800',
    id: '#ad1457',
    before: <span style={beforeOptions('#ad1457')}></span>,
  },
  '--epods--color-pink-900': {
    label: 'pink-900',
    id: '#880e4f',
    before: <span style={beforeOptions('#880e4f')}></span>,
  },
  '--epods--color-pink-a-100': {
    label: 'pink-a-100',
    id: '#ff80ab',
    before: <span style={beforeOptions('#ff80ab')}></span>,
  },
  '--epods--color-pink-a-200': {
    label: 'pink-a-200',
    id: '#ff4081',
    before: <span style={beforeOptions('#ff4081')}></span>,
  },
  '--epods--color-pink-a-400': {
    label: 'pink-a-400',
    id: '#f50057',
    before: <span style={beforeOptions('#f50057')}></span>,
  },
  '--epods--color-pink-a-700': {
    label: 'pink-a-700',
    id: '#c51162',
    before: <span style={beforeOptions('#c51162')}></span>,
  },

  /*Purple*/
  '--epods--color-purple-50': {
    label: 'purple-50',
    id: '#f3e5f5',
    before: <span style={beforeOptions('#f3e5f5')}></span>,
  },
  '--epods--color-purple-100': {
    label: 'purple-100',
    id: '#e1bee7',
    before: <span style={beforeOptions('#e1bee7')}></span>,
  },
  '--epods--color-purple-200': {
    label: 'purple-200',
    id: '#ce93d8',
    before: <span style={beforeOptions('#ce93d8')}></span>,
  },
  '--epods--color-purple-300': {
    label: 'purple-300',
    id: '#ba68c8',
    before: <span style={beforeOptions('#ba68c8')}></span>,
  },
  '--epods--color-purple-400': {
    label: 'purple-400',
    id: '#ab47bc',
    before: <span style={beforeOptions('#ab47bc')}></span>,
  },
  '--epods--color-purple-500': {
    label: 'purple-500',
    id: '#9c27b0',
    before: <span style={beforeOptions('#9c27b0')}></span>,
  },
  '--epods--color-purple-600': {
    label: 'purple-600',
    id: '#8e24aa',
    before: <span style={beforeOptions('#8e24aa')}></span>,
  },
  '--epods--color-purple-700': {
    label: 'purple-700',
    id: '#7b1fa2',
    before: <span style={beforeOptions('#7b1fa2')}></span>,
  },
  '--epods--color-purple-800': {
    label: 'purple-800',
    id: '#6a1b9a',
    before: <span style={beforeOptions('#6a1b9a')}></span>,
  },
  '--epods--color-purple-900': {
    label: 'purple-900',
    id: '#4a148c',
    before: <span style={beforeOptions('#4a148c')}></span>,
  },
  '--epods--color-purple-a-100': {
    label: 'purple-a-100',
    id: '#ea80fc',
    before: <span style={beforeOptions('#ea80fc')}></span>,
  },
  '--epods--color-purple-a-200': {
    label: 'purple-a-200',
    id: '#e040fb',
    before: <span style={beforeOptions('#e040fb')}></span>,
  },
  '--epods--color-purple-a-400': {
    label: 'purple-a-400',
    id: '#d500f9',
    before: <span style={beforeOptions('#d500f9')}></span>,
  },
  '--epods--color-purple-a-700': {
    label: 'purple-a-700',
    id: '#aa00ff',
    before: <span style={beforeOptions('#aa00ff')}></span>,
  },

  /*DeepPurple*/
  '--epods--color-deeppurple-50': {
    label: 'deeppurple-50',
    id: '#ede7f6',
    before: <span style={beforeOptions('#ede7f6')}></span>,
  },
  '--epods--color-deeppurple-100': {
    label: 'deeppurple-100',
    id: '#d1c4e9',
    before: <span style={beforeOptions('#d1c4e9')}></span>,
  },
  '--epods--color-deeppurple-200': {
    label: 'deeppurple-200',
    id: '#b39ddb',
    before: <span style={beforeOptions('#b39ddb')}></span>,
  },
  '--epods--color-deeppurple-300': {
    label: 'deeppurple-300',
    id: '#9575cd',
    before: <span style={beforeOptions('#9575cd')}></span>,
  },
  '--epods--color-deeppurple-400': {
    label: 'deeppurple-400',
    id: '#7e57c2',
    before: <span style={beforeOptions('#7e57c2')}></span>,
  },
  '--epods--color-deeppurple-500': {
    label: 'deeppurple-500',
    id: '#673ab7',
    before: <span style={beforeOptions('#673ab7')}></span>,
  },
  '--epods--color-deeppurple-600': {
    label: 'deeppurple-600',
    id: '#5e35b1',
    before: <span style={beforeOptions('#5e35b1')}></span>,
  },
  '--epods--color-deeppurple-700': {
    label: 'deeppurple-700',
    id: '#512da8',
    before: <span style={beforeOptions('#512da8')}></span>,
  },
  '--epods--color-deeppurple-800': {
    label: 'deeppurple-800',
    id: '#4527a0',
    before: <span style={beforeOptions('#4527a0')}></span>,
  },
  '--epods--color-deeppurple-900': {
    label: 'deeppurple-900',
    id: '#311b92',
    before: <span style={beforeOptions('#311b92')}></span>,
  },
  '--epods--color-deeppurple-a-100': {
    label: 'deeppurple-a-100',
    id: '#b388ff',
    before: <span style={beforeOptions('#b388ff')}></span>,
  },
  '--epods--color-deeppurple-a-200': {
    label: 'deeppurple-a-200',
    id: '#7c4dff',
    before: <span style={beforeOptions('#7c4dff')}></span>,
  },
  '--epods--color-deeppurple-a-400': {
    label: 'deeppurple-a-400',
    id: '#651fff',
    before: <span style={beforeOptions('#651fff')}></span>,
  },
  '--epods--color-deeppurple-a-700': {
    label: 'deeppurple-a-700',
    id: '#6200ea',
    before: <span style={beforeOptions('#6200ea')}></span>,
  },

  /*Indigo*/
  '--epods--color-indigo-50': {
    label: 'indigo-50',
    id: '#e8eaf6',
    before: <span style={beforeOptions('#e8eaf6')}></span>,
  },
  '--epods--color-indigo-100': {
    label: 'indigo-100',
    id: '#c5cae9',
    before: <span style={beforeOptions('#c5cae9')}></span>,
  },
  '--epods--color-indigo-200': {
    label: 'indigo-200',
    id: '#9fa8da',
    before: <span style={beforeOptions('#9fa8da')}></span>,
  },
  '--epods--color-indigo-300': {
    label: 'indigo-300',
    id: '#7986cb',
    before: <span style={beforeOptions('#7986cb')}></span>,
  },
  '--epods--color-indigo-400': {
    label: 'indigo-400',
    id: '#5c6bc0',
    before: <span style={beforeOptions('#5c6bc0')}></span>,
  },
  '--epods--color-indigo-500': {
    label: 'indigo-500',
    id: '#3f51b5',
    before: <span style={beforeOptions('#3f51b5')}></span>,
  },
  '--epods--color-indigo-600': {
    label: 'indigo-600',
    id: '#3949ab',
    before: <span style={beforeOptions('#3949ab')}></span>,
  },
  '--epods--color-indigo-700': {
    label: 'indigo-700',
    id: '#303f9f',
    before: <span style={beforeOptions('#303f9f')}></span>,
  },
  '--epods--color-indigo-800': {
    label: 'indigo-800',
    id: '#283593',
    before: <span style={beforeOptions('#283593')}></span>,
  },
  '--epods--color-indigo-900': {
    label: 'indigo-900',
    id: '#1a237e',
    before: <span style={beforeOptions('#1a237e')}></span>,
  },
  '--epods--color-indigo-a-100': {
    label: 'indigo-a-100',
    id: '#8c9eff',
    before: <span style={beforeOptions('#8c9eff')}></span>,
  },
  '--epods--color-indigo-a-200': {
    label: 'indigo-a-200',
    id: '#536dfe',
    before: <span style={beforeOptions('#536dfe')}></span>,
  },
  '--epods--color-indigo-a-400': {
    label: 'indigo-a-400',
    id: '#3d5afe',
    before: <span style={beforeOptions('#3d5afe')}></span>,
  },
  '--epods--color-indigo-a-700': {
    label: 'indigo-a-700',
    id: '#304ffe',
    before: <span style={beforeOptions('#304ffe')}></span>,
  },

  /*Blue*/
  '--epods--color-blue-50': { label: 'blue-50', id: '#e3f2fd', before: <span style={beforeOptions('#e3f2fd')}></span> },
  '--epods--color-blue-100': {
    label: 'blue-100',
    id: '#bbdefb',
    before: <span style={beforeOptions('#bbdefb')}></span>,
  },
  '--epods--color-blue-200': {
    label: 'blue-200',
    id: '#90caf9',
    before: <span style={beforeOptions('#90caf9')}></span>,
  },
  '--epods--color-blue-300': {
    label: 'blue-300',
    id: '#64b5f6',
    before: <span style={beforeOptions('#64b5f6')}></span>,
  },
  '--epods--color-blue-400': {
    label: 'blue-400',
    id: '#42a5f5',
    before: <span style={beforeOptions('#42a5f5')}></span>,
  },
  '--epods--color-blue-500': {
    label: 'blue-500',
    id: '#2196f3',
    before: <span style={beforeOptions('#2196f3')}></span>,
  },
  '--epods--color-blue-600': {
    label: 'blue-600',
    id: '#1e88e5',
    before: <span style={beforeOptions('#1e88e5')}></span>,
  },
  '--epods--color-blue-700': {
    label: 'blue-700',
    id: '#1976d2',
    before: <span style={beforeOptions('#1976d2')}></span>,
  },
  '--epods--color-blue-800': {
    label: 'blue-800',
    id: '#1565c0',
    before: <span style={beforeOptions('#1565c0')}></span>,
  },
  '--epods--color-blue-900': {
    label: 'blue-900',
    id: '#0d47a1',
    before: <span style={beforeOptions('#0d47a1')}></span>,
  },
  '--epods--color-blue-a-100': {
    label: 'blue-a-100',
    id: '#82b1ff',
    before: <span style={beforeOptions('#82b1ff')}></span>,
  },
  '--epods--color-blue-a-200': {
    label: 'blue-a-200',
    id: '#448aff',
    before: <span style={beforeOptions('#448aff')}></span>,
  },
  '--epods--color-blue-a-400': {
    label: 'blue-a-400',
    id: '#2979ff',
    before: <span style={beforeOptions('#2979ff')}></span>,
  },
  '--epods--color-blue-a-700': {
    label: 'blue-a-700',
    id: '#066ae3',
    before: <span style={beforeOptions('#066ae3')}></span>,
  },

  /*Light Blue*/
  '--epods--color-lightblue-50': {
    label: 'lightblue-50',
    id: '#e1f5fe',
    before: <span style={beforeOptions('#e1f5fe')}></span>,
  },
  '--epods--color-lightblue-100': {
    label: 'lightblue-100',
    id: '#b3e5fc',
    before: <span style={beforeOptions('#b3e5fc')}></span>,
  },
  '--epods--color-lightblue-200': {
    label: 'lightblue-200',
    id: '#81d4fa',
    before: <span style={beforeOptions('#81d4fa')}></span>,
  },
  '--epods--color-lightblue-300': {
    label: 'lightblue-300',
    id: '#4fc3f7',
    before: <span style={beforeOptions('#4fc3f7')}></span>,
  },
  '--epods--color-lightblue-400': {
    label: 'lightblue-400',
    id: '#29b6f6',
    before: <span style={beforeOptions('#29b6f6')}></span>,
  },
  '--epods--color-lightblue-500': {
    label: 'lightblue-500',
    id: '#03a9f4',
    before: <span style={beforeOptions('#03a9f4')}></span>,
  },
  '--epods--color-lightblue-600': {
    label: 'lightblue-600',
    id: '#039be5',
    before: <span style={beforeOptions('#039be5')}></span>,
  },
  '--epods--color-lightblue-700': {
    label: 'lightblue-700',
    id: '#0288d1',
    before: <span style={beforeOptions('#0288d1')}></span>,
  },
  '--epods--color-lightblue-800': {
    label: 'lightblue-800',
    id: '#0277bd',
    before: <span style={beforeOptions('#0277bd')}></span>,
  },
  '--epods--color-lightblue-900': {
    label: 'lightblue-900',
    id: '#01579b',
    before: <span style={beforeOptions('#01579b')}></span>,
  },
  '--epods--color-lightblue-a-100': {
    label: 'lightblue-a-100',
    id: '#80d8ff',
    before: <span style={beforeOptions('#80d8ff')}></span>,
  },
  '--epods--color-lightblue-a-200': {
    label: 'lightblue-a-200',
    id: '#40c4ff',
    before: <span style={beforeOptions('#40c4ff')}></span>,
  },
  '--epods--color-lightblue-a-400': {
    label: 'lightblue-a-400',
    id: '#00b0ff',
    before: <span style={beforeOptions('#00b0ff')}></span>,
  },
  '--epods--color-lightblue-a-700': {
    label: 'lightblue-a-700',
    id: '#0091ea',
    before: <span style={beforeOptions('#0091ea')}></span>,
  },

  /*Cyan*/
  '--epods--color-cyan-50': { label: 'cyan-50', id: '#e0f7fa', before: <span style={beforeOptions('#e0f7fa')}></span> },
  '--epods--color-cyan-100': {
    label: 'cyan-100',
    id: '#b2ebf2',
    before: <span style={beforeOptions('#b2ebf2')}></span>,
  },
  '--epods--color-cyan-200': {
    label: 'cyan-200',
    id: '#80deea',
    before: <span style={beforeOptions('#80deea')}></span>,
  },
  '--epods--color-cyan-300': {
    label: 'cyan-300',
    id: '#4dd0e1',
    before: <span style={beforeOptions('#4dd0e1')}></span>,
  },
  '--epods--color-cyan-400': {
    label: 'cyan-400',
    id: '#26c6da',
    before: <span style={beforeOptions('#26c6da')}></span>,
  },
  '--epods--color-cyan-500': {
    label: 'cyan-500',
    id: '#00bcd4',
    before: <span style={beforeOptions('#00bcd4')}></span>,
  },
  '--epods--color-cyan-600': {
    label: 'cyan-600',
    id: '#00acc1',
    before: <span style={beforeOptions('#00acc1')}></span>,
  },
  '--epods--color-cyan-700': {
    label: 'cyan-700',
    id: '#0097a7',
    before: <span style={beforeOptions('#0097a7')}></span>,
  },
  '--epods--color-cyan-800': {
    label: 'cyan-800',
    id: '#00838f',
    before: <span style={beforeOptions('#00838f')}></span>,
  },
  '--epods--color-cyan-900': {
    label: 'cyan-900',
    id: '#006064',
    before: <span style={beforeOptions('#006064')}></span>,
  },
  '--epods--color-cyan-a-100': {
    label: 'cyan-a-100',
    id: '#84ffff',
    before: <span style={beforeOptions('#84ffff')}></span>,
  },
  '--epods--color-cyan-a-200': {
    label: 'cyan-a-200',
    id: '#18ffff',
    before: <span style={beforeOptions('#18ffff')}></span>,
  },
  '--epods--color-cyan-a-400': {
    label: 'cyan-a-400',
    id: '#00e5ff',
    before: <span style={beforeOptions('#00e5ff')}></span>,
  },
  '--epods--color-cyan-a-700': {
    label: 'cyan-a-700',
    id: '#00b8d4',
    before: <span style={beforeOptions('#00b8d4')}></span>,
  },

  /*Teal*/
  '--epods--color-teal-50': { label: 'teal-50', id: '#e0f2f1', before: <span style={beforeOptions('#e0f2f1')}></span> },
  '--epods--color-teal-100': {
    label: 'teal-100',
    id: '#b2dfdb',
    before: <span style={beforeOptions('#b2dfdb')}></span>,
  },
  '--epods--color-teal-200': {
    label: 'teal-200',
    id: '#80cbc4',
    before: <span style={beforeOptions('#80cbc4')}></span>,
  },
  '--epods--color-teal-300': {
    label: 'teal-300',
    id: '#4db6ac',
    before: <span style={beforeOptions('#4db6ac')}></span>,
  },
  '--epods--color-teal-400': {
    label: 'teal-400',
    id: '#26a69a',
    before: <span style={beforeOptions('#26a69a')}></span>,
  },
  '--epods--color-teal-500': {
    label: 'teal-500',
    id: '#009688',
    before: <span style={beforeOptions('#009688')}></span>,
  },
  '--epods--color-teal-600': {
    label: 'teal-600',
    id: '#00897b',
    before: <span style={beforeOptions('#00897b')}></span>,
  },
  '--epods--color-teal-700': {
    label: 'teal-700',
    id: '#00796b',
    before: <span style={beforeOptions('#00796b')}></span>,
  },
  '--epods--color-teal-800': {
    label: 'teal-800',
    id: '#00695c',
    before: <span style={beforeOptions('#00695c')}></span>,
  },
  '--epods--color-teal-900': {
    label: 'teal-900',
    id: '#004d40',
    before: <span style={beforeOptions('#004d40')}></span>,
  },
  '--epods--color-teal-a-100': {
    label: 'teal-a-100',
    id: '#a7ffeb',
    before: <span style={beforeOptions('#a7ffeb')}></span>,
  },
  '--epods--color-teal-a-200': {
    label: 'teal-a-200',
    id: '#64ffda',
    before: <span style={beforeOptions('#64ffda')}></span>,
  },
  '--epods--color-teal-a-400': {
    label: 'teal-a-400',
    id: '#1de9b6',
    before: <span style={beforeOptions('#1de9b6')}></span>,
  },
  '--epods--color-teal-a-700': {
    label: 'teal-a-700',
    id: '#00bfa5',
    before: <span style={beforeOptions('#00bfa5')}></span>,
  },

  /*Green*/
  '--epods--color-green-50': {
    label: 'green-50',
    id: '#e8f5e9',
    before: <span style={beforeOptions('#e8f5e9')}></span>,
  },
  '--epods--color-green-100': {
    label: 'green-100',
    id: '#c8e6c9',
    before: <span style={beforeOptions('#c8e6c9')}></span>,
  },
  '--epods--color-green-200': {
    label: 'green-200',
    id: '#a5d6a7',
    before: <span style={beforeOptions('#a5d6a7')}></span>,
  },
  '--epods--color-green-300': {
    label: 'green-300',
    id: '#81c784',
    before: <span style={beforeOptions('#81c784')}></span>,
  },
  '--epods--color-green-400': {
    label: 'green-400',
    id: '#66bb6a',
    before: <span style={beforeOptions('#66bb6a')}></span>,
  },
  '--epods--color-green-500': {
    label: 'green-500',
    id: '#4caf50',
    before: <span style={beforeOptions('#4caf50')}></span>,
  },
  '--epods--color-green-600': {
    label: 'green-600',
    id: '#43a047',
    before: <span style={beforeOptions('#43a047')}></span>,
  },
  '--epods--color-green-700': {
    label: 'green-700',
    id: '#388e3c',
    before: <span style={beforeOptions('#388e3c')}></span>,
  },
  '--epods--color-green-800': {
    label: 'green-800',
    id: '#2e7d32',
    before: <span style={beforeOptions('#2e7d32')}></span>,
  },
  '--epods--color-green-900': {
    label: 'green-900',
    id: '#1b5e20',
    before: <span style={beforeOptions('#1b5e20')}></span>,
  },
  '--epods--color-green-a-100': {
    label: 'green-a-100',
    id: '#b9f6ca',
    before: <span style={beforeOptions('#b9f6ca')}></span>,
  },
  '--epods--color-green-a-200': {
    label: 'green-a-200',
    id: '#69f0ae',
    before: <span style={beforeOptions('#69f0ae')}></span>,
  },
  '--epods--color-green-a-400': {
    label: 'green-a-400',
    id: '#00e676',
    before: <span style={beforeOptions('#00e676')}></span>,
  },
  '--epods--color-green-a-700': {
    label: 'green-a-700',
    id: '#00c853',
    before: <span style={beforeOptions('#00c853')}></span>,
  },

  /*Light Green*/
  '--epods--color-lightgreen-50': {
    label: 'lightgreen-50',
    id: '#f1f8e9',
    before: <span style={beforeOptions('#f1f8e9')}></span>,
  },
  '--epods--color-lightgreen-100': {
    label: 'lightgreen-100',
    id: '#dcedc8',
    before: <span style={beforeOptions('#dcedc8')}></span>,
  },
  '--epods--color-lightgreen-200': {
    label: 'lightgreen-200',
    id: '#c5e1a5',
    before: <span style={beforeOptions('#c5e1a5')}></span>,
  },
  '--epods--color-lightgreen-300': {
    label: 'lightgreen-300',
    id: '#aed581',
    before: <span style={beforeOptions('#aed581')}></span>,
  },
  '--epods--color-lightgreen-400': {
    label: 'lightgreen-400',
    id: '#9ccc65',
    before: <span style={beforeOptions('#9ccc65')}></span>,
  },
  '--epods--color-lightgreen-500': {
    label: 'lightgreen-500',
    id: '#8bc34a',
    before: <span style={beforeOptions('#8bc34a')}></span>,
  },
  '--epods--color-lightgreen-600': {
    label: 'lightgreen-600',
    id: '#7cb342',
    before: <span style={beforeOptions('#7cb342')}></span>,
  },
  '--epods--color-lightgreen-700': {
    label: 'lightgreen-700',
    id: '#689f38',
    before: <span style={beforeOptions('#689f38')}></span>,
  },
  '--epods--color-lightgreen-800': {
    label: 'lightgreen-800',
    id: '#558b2f',
    before: <span style={beforeOptions('#558b2f')}></span>,
  },
  '--epods--color-lightgreen-900': {
    label: 'lightgreen-900',
    id: '#33691e',
    before: <span style={beforeOptions('#33691e')}></span>,
  },
  '--epods--color-lightgreen-a-100': {
    label: 'lightgreen-a-100',
    id: '#ccff90',
    before: <span style={beforeOptions('#ccff90')}></span>,
  },
  '--epods--color-lightgreen-a-200': {
    label: 'lightgreen-a-200',
    id: '#b2ff59',
    before: <span style={beforeOptions('#b2ff59')}></span>,
  },
  '--epods--color-lightgreen-a-400': {
    label: 'lightgreen-a-400',
    id: '#76ff03',
    before: <span style={beforeOptions('#76ff03')}></span>,
  },
  '--epods--color-lightgreen-a-700': {
    label: 'lightgreen-a-700',
    id: '#64dd17',
    before: <span style={beforeOptions('#64dd17')}></span>,
  },

  /*Lime*/
  '--epods--color-lime-50': { label: 'lime-50', id: '#f9fbe7', before: <span style={beforeOptions('#f9fbe7')}></span> },
  '--epods--color-lime-100': {
    label: 'lime-100',
    id: '#f0f4c3',
    before: <span style={beforeOptions('#f0f4c3')}></span>,
  },
  '--epods--color-lime-200': {
    label: 'lime-200',
    id: '#e6ee9c',
    before: <span style={beforeOptions('#e6ee9c')}></span>,
  },
  '--epods--color-lime-300': {
    label: 'lime-300',
    id: '#dce775',
    before: <span style={beforeOptions('#dce775')}></span>,
  },
  '--epods--color-lime-400': {
    label: 'lime-400',
    id: '#d4e157',
    before: <span style={beforeOptions('#d4e157')}></span>,
  },
  '--epods--color-lime-500': {
    label: 'lime-500',
    id: '#cddc39',
    before: <span style={beforeOptions('#cddc39')}></span>,
  },
  '--epods--color-lime-600': {
    label: 'lime-600',
    id: '#c0ca33',
    before: <span style={beforeOptions('#c0ca33')}></span>,
  },
  '--epods--color-lime-700': {
    label: 'lime-700',
    id: '#afb42b',
    before: <span style={beforeOptions('#afb42b')}></span>,
  },
  '--epods--color-lime-800': {
    label: 'lime-800',
    id: '#9e9d24',
    before: <span style={beforeOptions('#9e9d24')}></span>,
  },
  '--epods--color-lime-900': {
    label: 'lime-900',
    id: '#827717',
    before: <span style={beforeOptions('#827717')}></span>,
  },
  '--epods--color-lime-a-100': {
    label: 'lime-a-100',
    id: '#f4ff81',
    before: <span style={beforeOptions('#f4ff81')}></span>,
  },
  '--epods--color-lime-a-200': {
    label: 'lime-a-200',
    id: '#eeff41',
    before: <span style={beforeOptions('#eeff41')}></span>,
  },
  '--epods--color-lime-a-400': {
    label: 'lime-a-400',
    id: '#c6ff00',
    before: <span style={beforeOptions('#c6ff00')}></span>,
  },
  '--epods--color-lime-a-700': {
    label: 'lime-a-700',
    id: '#aeea00',
    before: <span style={beforeOptions('#aeea00')}></span>,
  },

  /*Yellow*/
  '--epods--color-yellow-50': {
    label: 'yellow-50',
    id: '#fffde7',
    before: <span style={beforeOptions('#fffde7')}></span>,
  },
  '--epods--color-yellow-100': {
    label: 'yellow-100',
    id: '#fff9c4',
    before: <span style={beforeOptions('#fff9c4')}></span>,
  },
  '--epods--color-yellow-200': {
    label: 'yellow-200',
    id: '#fff59d',
    before: <span style={beforeOptions('#fff59d')}></span>,
  },
  '--epods--color-yellow-300': {
    label: 'yellow-300',
    id: '#fff176',
    before: <span style={beforeOptions('#fff176')}></span>,
  },
  '--epods--color-yellow-400': {
    label: 'yellow-400',
    id: '#ffee58',
    before: <span style={beforeOptions('#ffee58')}></span>,
  },
  '--epods--color-yellow-500': {
    label: 'yellow-500',
    id: '#ffeb3b',
    before: <span style={beforeOptions('#ffeb3b')}></span>,
  },
  '--epods--color-yellow-600': {
    label: 'yellow-600',
    id: '#fdd835',
    before: <span style={beforeOptions('#fdd835')}></span>,
  },
  '--epods--color-yellow-700': {
    label: 'yellow-700',
    id: '#fbc02d',
    before: <span style={beforeOptions('#fbc02d')}></span>,
  },
  '--epods--color-yellow-800': {
    label: 'yellow-800',
    id: '#f9a825',
    before: <span style={beforeOptions('#f9a825')}></span>,
  },
  '--epods--color-yellow-900': {
    label: 'yellow-900',
    id: '#f57f17',
    before: <span style={beforeOptions('#f57f17')}></span>,
  },
  '--epods--color-yellow-a-100': {
    label: 'yellow-a-100',
    id: '#ffff8d',
    before: <span style={beforeOptions('#ffff8d')}></span>,
  },
  '--epods--color-yellow-a-200': {
    label: 'yellow-a-200',
    id: '#ffff00',
    before: <span style={beforeOptions('#ffff00')}></span>,
  },
  '--epods--color-yellow-a-400': {
    label: 'yellow-a-400',
    id: '#ffea00',
    before: <span style={beforeOptions('#ffea00')}></span>,
  },
  '--epods--color-yellow-a-700': {
    label: 'yellow-a-700',
    id: '#ffd600',
    before: <span style={beforeOptions('#ffd600')}></span>,
  },

  /*Amber*/
  '--epods--color-amber-50': {
    label: 'amber-50',
    id: '#fff8e1',
    before: <span style={beforeOptions('#fff8e1')}></span>,
  },
  '--epods--color-amber-100': {
    label: 'amber-100',
    id: '#ffecb3',
    before: <span style={beforeOptions('#ffecb3')}></span>,
  },
  '--epods--color-amber-200': {
    label: 'amber-200',
    id: '#ffe082',
    before: <span style={beforeOptions('#ffe082')}></span>,
  },
  '--epods--color-amber-300': {
    label: 'amber-300',
    id: '#ffd54f',
    before: <span style={beforeOptions('#ffd54f')}></span>,
  },
  '--epods--color-amber-400': {
    label: 'amber-400',
    id: '#ffca28',
    before: <span style={beforeOptions('#ffca28')}></span>,
  },
  '--epods--color-amber-500': {
    label: 'amber-500',
    id: '#ffc107',
    before: <span style={beforeOptions('#ffc107')}></span>,
  },
  '--epods--color-amber-600': {
    label: 'amber-600',
    id: '#ffb300',
    before: <span style={beforeOptions('#ffb300')}></span>,
  },
  '--epods--color-amber-700': {
    label: 'amber-700',
    id: '#ffa000',
    before: <span style={beforeOptions('#ffa000')}></span>,
  },
  '--epods--color-amber-800': {
    label: 'amber-800',
    id: '#ff8f00',
    before: <span style={beforeOptions('#ff8f00')}></span>,
  },
  '--epods--color-amber-900': {
    label: 'amber-900',
    id: '#ff6f00',
    before: <span style={beforeOptions('#ff6f00')}></span>,
  },
  '--epods--color-amber-a-100': {
    label: 'amber-a-100',
    id: '#ffe57f',
    before: <span style={beforeOptions('#ffe57f')}></span>,
  },
  '--epods--color-amber-a-200': {
    label: 'amber-a-200',
    id: '#ffd740',
    before: <span style={beforeOptions('#ffd740')}></span>,
  },
  '--epods--color-amber-a-400': {
    label: 'amber-a-400',
    id: '#ffc400',
    before: <span style={beforeOptions('#ffc400')}></span>,
  },
  '--epods--color-amber-a-700': {
    label: 'amber-a-700',
    id: '#ffab00',
    before: <span style={beforeOptions('#ffab00')}></span>,
  },

  /*Orange*/
  '--epods--color-orange-50': {
    label: 'orange-50',
    id: '#fff3e0',
    before: <span style={beforeOptions('#fff3e0')}></span>,
  },
  '--epods--color-orange-100': {
    label: 'orange-100',
    id: '#ffe0b2',
    before: <span style={beforeOptions('#ffe0b2')}></span>,
  },
  '--epods--color-orange-200': {
    label: 'orange-200',
    id: '#ffcc80',
    before: <span style={beforeOptions('#ffcc80')}></span>,
  },
  '--epods--color-orange-300': {
    label: 'orange-300',
    id: '#ffb74d',
    before: <span style={beforeOptions('#ffb74d')}></span>,
  },
  '--epods--color-orange-400': {
    label: 'orange-400',
    id: '#ffa726',
    before: <span style={beforeOptions('#ffa726')}></span>,
  },
  '--epods--color-orange-500': {
    label: 'orange-500',
    id: '#ff9800',
    before: <span style={beforeOptions('#ff9800')}></span>,
  },
  '--epods--color-orange-600': {
    label: 'orange-600',
    id: '#fb8c00',
    before: <span style={beforeOptions('#fb8c00')}></span>,
  },
  '--epods--color-orange-700': {
    label: 'orange-700',
    id: '#f57c00',
    before: <span style={beforeOptions('#f57c00')}></span>,
  },
  '--epods--color-orange-800': {
    label: 'orange-800',
    id: '#ef6c00',
    before: <span style={beforeOptions('#ef6c00')}></span>,
  },
  '--epods--color-orange-900': {
    label: 'orange-900',
    id: '#e65100',
    before: <span style={beforeOptions('#e65100')}></span>,
  },
  '--epods--color-orange-a-100': {
    label: 'orange-a-100',
    id: '#ffd180',
    before: <span style={beforeOptions('#ffd180')}></span>,
  },
  '--epods--color-orange-a-200': {
    label: 'orange-a-200',
    id: '#ffab40',
    before: <span style={beforeOptions('#ffab40')}></span>,
  },
  '--epods--color-orange-a-400': {
    label: 'orange-a-400',
    id: '#ff9100',
    before: <span style={beforeOptions('#ff9100')}></span>,
  },
  '--epods--color-orange-a-700': {
    label: 'orange-a-700',
    id: '#ff6d00',
    before: <span style={beforeOptions('#ff6d00')}></span>,
  },

  /*Deep Orange*/
  '--epods--color-deeporange-50': {
    label: 'deeporange-50',
    id: '#fbe9e7',
    before: <span style={beforeOptions('#fbe9e7')}></span>,
  },
  '--epods--color-deeporange-100': {
    label: 'deeporange-100',
    id: '#ffccbc',
    before: <span style={beforeOptions('#ffccbc')}></span>,
  },
  '--epods--color-deeporange-200': {
    label: 'deeporange-200',
    id: '#ffab91',
    before: <span style={beforeOptions('#ffab91')}></span>,
  },
  '--epods--color-deeporange-300': {
    label: 'deeporange-300',
    id: '#ff8a65',
    before: <span style={beforeOptions('#ff8a65')}></span>,
  },
  '--epods--color-deeporange-400': {
    label: 'deeporange-400',
    id: '#ff7043',
    before: <span style={beforeOptions('#ff7043')}></span>,
  },
  '--epods--color-deeporange-500': {
    label: 'deeporange-500',
    id: '#ff5722',
    before: <span style={beforeOptions('#ff5722')}></span>,
  },
  '--epods--color-deeporange-600': {
    label: 'deeporange-600',
    id: '#f4511e',
    before: <span style={beforeOptions('#f4511e')}></span>,
  },
  '--epods--color-deeporange-700': {
    label: 'deeporange-700',
    id: '#e64a19',
    before: <span style={beforeOptions('#e64a19')}></span>,
  },
  '--epods--color-deeporange-800': {
    label: 'deeporange-800',
    id: '#d84315',
    before: <span style={beforeOptions('#d84315')}></span>,
  },
  '--epods--color-deeporange-900': {
    label: 'deeporange-900',
    id: '#bf360c',
    before: <span style={beforeOptions('#bf360c')}></span>,
  },
  '--epods--color-deeporange-a-100': {
    label: 'deeporange-a-100',
    id: '#ff9e80',
    before: <span style={beforeOptions('#ff9e80')}></span>,
  },
  '--epods--color-deeporange-a-200': {
    label: 'deeporange-a-200',
    id: '#ff6e40',
    before: <span style={beforeOptions('#ff6e40')}></span>,
  },
  '--epods--color-deeporange-a-400': {
    label: 'deeporange-a-400',
    id: '#ff3d00',
    before: <span style={beforeOptions('#ff3d00')}></span>,
  },
  '--epods--color-deeporange-a-700': {
    label: 'deeporange-a-700',
    id: '#dd2c00',
    before: <span style={beforeOptions('#dd2c00')}></span>,
  },

  /*Brown*/
  '--epods--color-brown-50': {
    label: 'brown-50',
    id: '#efebe9',
    before: <span style={beforeOptions('#efebe9')}></span>,
  },
  '--epods--color-brown-100': {
    label: 'brown-100',
    id: '#d7ccc8',
    before: <span style={beforeOptions('#d7ccc8')}></span>,
  },
  '--epods--color-brown-200': {
    label: 'brown-200',
    id: '#bcaaa4',
    before: <span style={beforeOptions('#bcaaa4')}></span>,
  },
  '--epods--color-brown-300': {
    label: 'brown-300',
    id: '#a1887f',
    before: <span style={beforeOptions('#a1887f')}></span>,
  },
  '--epods--color-brown-400': {
    label: 'brown-400',
    id: '#8d6e63',
    before: <span style={beforeOptions('#8d6e63')}></span>,
  },
  '--epods--color-brown-500': {
    label: 'brown-500',
    id: '#795548',
    before: <span style={beforeOptions('#795548')}></span>,
  },
  '--epods--color-brown-600': {
    label: 'brown-600',
    id: '#6d4c41',
    before: <span style={beforeOptions('#6d4c41')}></span>,
  },
  '--epods--color-brown-700': {
    label: 'brown-700',
    id: '#5d4037',
    before: <span style={beforeOptions('#5d4037')}></span>,
  },
  '--epods--color-brown-800': {
    label: 'brown-800',
    id: '#4e342e',
    before: <span style={beforeOptions('#4e342e')}></span>,
  },
  '--epods--color-brown-900': {
    label: 'brown-900',
    id: '#3e2723',
    before: <span style={beforeOptions('#3e2723')}></span>,
  },

  /*Grey*/
  '--epods--color-grey-0': { label: 'grey-0', id: '#ffffff', before: <span style={beforeOptions('#ffffff')}></span> },
  '--epods--color-grey-50': { label: 'grey-50', id: '#fafafa', before: <span style={beforeOptions('#fafafa')}></span> },
  '--epods--color-grey-100': {
    label: 'grey-100',
    id: '#f5f5f5',
    before: <span style={beforeOptions('#f5f5f5')}></span>,
  },
  '--epods--color-grey-200': {
    label: 'grey-200',
    id: '#eeeeee',
    before: <span style={beforeOptions('#eeeeee')}></span>,
  },
  '--epods--color-grey-300': {
    label: 'grey-300',
    id: '#e0e0e0',
    before: <span style={beforeOptions('#e0e0e0')}></span>,
  },
  '--epods--color-grey-400': {
    label: 'grey-400',
    id: '#bdbdbd',
    before: <span style={beforeOptions('#bdbdbd')}></span>,
  },
  '--epods--color-grey-500': {
    label: 'grey-500',
    id: '#9e9e9e',
    before: <span style={beforeOptions('#9e9e9e')}></span>,
  },
  '--epods--color-grey-600': {
    label: 'grey-600',
    id: '#757575',
    before: <span style={beforeOptions('#757575')}></span>,
  },
  '--epods--color-grey-700': {
    label: 'grey-700',
    id: '#616161',
    before: <span style={beforeOptions('#616161')}></span>,
  },
  '--epods--color-grey-800': {
    label: 'grey-800',
    id: '#424242',
    before: <span style={beforeOptions('#424242')}></span>,
  },
  '--epods--color-grey-900': {
    label: 'grey-900',
    id: '#212121',
    before: <span style={beforeOptions('#212121')}></span>,
  },
  '--epods--color-grey-950': {
    label: 'grey-950',
    id: '#0b0c0c',
    before: <span style={beforeOptions('#0b0c0c')}></span>,
  },
  '--epods--color-grey-1000': {
    label: 'grey-1000',
    id: '#000000',
    before: <span style={beforeOptions('#000000')}></span>,
  },

  /*Blue Grey*/
  '--epods--color-bluegrey-50': {
    label: 'bluegrey-50',
    id: '#eceff1',
    before: <span style={beforeOptions('#eceff1')}></span>,
  },
  '--epods--color-bluegrey-100': {
    label: 'bluegrey-100',
    id: '#cfd8dc',
    before: <span style={beforeOptions('#cfd8dc')}></span>,
  },
  '--epods--color-bluegrey-200': {
    label: 'bluegrey-200',
    id: '#b0bec5',
    before: <span style={beforeOptions('#b0bec5')}></span>,
  },
  '--epods--color-bluegrey-300': {
    label: 'bluegrey-300',
    id: '#90a4ae',
    before: <span style={beforeOptions('#90a4ae')}></span>,
  },
  '--epods--color-bluegrey-400': {
    label: 'bluegrey-400',
    id: '#78909c',
    before: <span style={beforeOptions('#78909c')}></span>,
  },
  '--epods--color-bluegrey-500': {
    label: 'bluegrey-500',
    id: '#5e7c8f',
    before: <span style={beforeOptions('#5e7c8f')}></span>,
  },
  '--epods--color-bluegrey-600': {
    label: 'bluegrey-600',
    id: '#546e7a',
    before: <span style={beforeOptions('#546e7a')}></span>,
  },
  '--epods--color-bluegrey-700': {
    label: 'bluegrey-700',
    id: '#455a64',
    before: <span style={beforeOptions('#455a64')}></span>,
  },
  '--epods--color-bluegrey-800': {
    label: 'bluegrey-800',
    id: '#37474f',
    before: <span style={beforeOptions('#37474f')}></span>,
  },
  '--epods--color-bluegrey-900': {
    label: 'bluegrey-900',
    id: '#263238',
    before: <span style={beforeOptions('#263238')}></span>,
  },
};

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
  '--epods--color-brand-dark': [
    {
      label: 'bluegrey-500',
      id: 'var(--epods--color-bluegrey-500)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-500)')}></span>,
    },
  ],
  '--epods--color-white': [
    {
      label: 'grey-0',
      id: 'var(--epods--color-grey-0)',
      before: <span style={beforeOptions('var(--epods--color-grey-0)')}></span>,
    },
  ],
  '--epods--color-background-btn-primary-active': [
    {
      label: 'bg-primary-active',
      id: 'var(--epods--color-bg-primary-active)',
      before: <span style={beforeOptions('var(--epods--color-bg-primary-active)')}></span>,
    },
  ],
  '--epods--color-btn-primary-disabled': [
    {
      label: 'bg-primary-disabled',
      id: 'var(--epods--color-bg-primary-disabled)',
      before: <span style={beforeOptions('var(--epods--color-bg-primary-disabled)')}></span>,
    },
  ],
  '--epods--color-background-btn-outline-hover': [
    { label: '#38576e', id: '#38576e', before: <span style={beforeOptions('#38576e')}></span> },
  ],
  '--epods--item-hover': [
    {
      label: 'bluegrey-50',
      id: 'var(--epods--color-bluegrey-50)',
      before: <span style={beforeOptions('var(--epods--color-bluegrey-50)')}></span>,
    },
  ],
};

export const Example = () => {
  const [valueColor, setValueColor] = useState<any>([{ label: 'Azure', id: '#F0FFFF' }]);

  return (
    <div style={{ maxWidth: '400px' }}>
      <FormControl label={<>Select or type a color</>}>
        <Dropdown
          options={_colorOptions}
          labelKey="label"
          valueKey="id"
          searchable
          clearable
          creatable
          value={valueColor}
          onChange={(params) => setValueColor(params.value)}
        />
      </FormControl>
    </div>
  );
};
