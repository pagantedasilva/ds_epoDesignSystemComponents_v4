import React from 'react';
import { CorporateStatefulPanelProps } from '../Panel/types';

export type IHeadline = {
  checked: boolean;
  id: string;
};

export type ExpandingSectionPanelContextType = {
  headlinesList: IHeadline[];
  setHeadlinesList: React.Dispatch<React.SetStateAction<IHeadline[]>>;
};

export type HeadlinesPanelProps = {
  /**
   * Child elements to be rendered within the panel.
   */
  children: React.ReactNode;
  /**
   * Indicates whether the panel is checked or not.
   */
  checked?: boolean;
  /**
   * Text for the custom separator that appears if `separatorText` is defined.
   * The presence of this prop generates the custom separator.
   */
  separatorText?: string;
} & Omit<CorporateStatefulPanelProps, 'hideSeparator'>;

export type HeadlineProps = {
  /**
   * Indicates whether the headline is checked or not.
   */
  checked?: boolean;
  /**
   * Unique identifier for the headline. If not provided, an automatic id will be used.
   */
  id?: string;
  /**
   * The headline title.
   */
  headline?: React.ReactNode | string;
  /**
   * Additional description for the headline.
   */
  description?: React.ReactNode | string;
  /**
   * Event handler for changes in the headline's checked state.
   */
  onChange?: React.ChangeEventHandler<HTMLInputElement> & React.FormEventHandler<HTMLInputElement>;
};
