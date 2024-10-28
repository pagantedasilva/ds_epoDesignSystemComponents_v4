import { CorporateBadge } from '../../../CorporateBadge';
import React from 'react';

export const argTypes = {
  avatarName: {
    table: {
      category: 'Content',
      type: {
        summary: 'String',
      },
    },
    control: { type: 'text' },
    defaultValue: 'Max Mustermann Doe',
  },
  items: {
    table: {
      category: 'Content',
    },
    control: { type: 'object' },
    defaultValue: [
      {
        label: (
          <div className="d-flex justify-content-between align-items-center w-100">
            <span>Notification</span>
            <CorporateBadge theme="info">4</CorporateBadge>
          </div>
        ),
      },
      { label: 'Settings', after: <CorporateBadge theme="info" className="flex-shrink-0">4</CorporateBadge> },
      { label: 'Logout' },
    ],
  },
  theme: {
    table: { disable: true },
  },
  size: {
    table: { disable: true },
  },
  renderAll: {
    table: { disable: true },
  },
  disabled: {
    table: { disable: true },
  },
  shape: {
    table: { disable: true },
  },
  buttongroupShape: {
    table: { disable: true },
  },
  icon: {
    table: { disable: true },
  },
  styleListContainer: {
    table: { disable: true },
  },
  popoverPlacement: {
    table: { disable: true },
  },
  popoverMountNode: {
    table: { disable: true },
  },
  multiselect: {
    table: { disable: true },
  },
  nestedComponent: {
    table: { disable: true },
  },
  rootProps: {
    table: { disable: true },
  },
  iconChevron: {
    table: { disable: true },
  },
  ignoreBoundary: {
    table: { disable: true },
  },
  buttonClassName: {
    table: { disable: true },
  },
  isCustomSizeList: {
    table: { disable: true },
  },
  isLoading: {
    table: { disable: true },
  },
  showArrow: {
    table: { disable: true },
  },
  popoverOverrides: {
    table: { disable: true },
  },
  buttonOverrides: {
    table: { disable: true },
  },
  popoverProps: {
    table: { disable: true },
  },
  isPopoverOpen: {
    table: { disable: true },
  },
  onOpenCallback: {
    table: { disable: true },
  },
  focusInset	
: {
    table: { disable: true },
  },
}
