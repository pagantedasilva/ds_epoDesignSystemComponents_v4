import React, { Component } from 'react';
import { ISmartProps, ISmartState } from './types';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';

type PropsType = ISmartProps & withPermissionsProps;
//export const DocProgressSteps: FC<ISmartProps & withPermissionsProps> = _props => (<></>);

/**
 */
export class DocProgressSteps extends Component<IPropTypes, ISmartState> {
  static defaultProps = {};

  render() {
    return <></>;
  }
}

interface IPropTypes {
  /**
   * curret step
   */
  current?: number;
}
/**
 */
export class DocStep extends Component<IPropStepTypes, ISmartState> {
  static defaultProps = {};

  render() {
    return <></>;
  }
}

interface IPropStepTypes {
  /**
   * curret step
   */
  title?: string;
}
