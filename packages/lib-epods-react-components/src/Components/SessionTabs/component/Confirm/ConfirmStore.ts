// @ts-nocheck
import {ReactNode} from 'react';
import { observable, action, computed } from 'mobx';
import { default as Disposable } from '../../utils/Disposable';
import { uuid } from '../../utils';

export default class ConfirmStore extends Disposable {
  @observable items = new Map();

  /**
   * Get confirmation by ID
   *
   * @param {String} id
   * @returns {IConfirmation}
   */
  get (id) {
    return this.items.get(id);
  }

  /**
   * Open the confirmation dialog
   *
   * @param {IConfirmation} item
   */
  @action open (item) {
    const {onOk, onCancel} = item;

    if (!item.id) {
      item.id = uuid();
    }

    item.onCancel = () => {
      if (onCancel) {
        onCancel();
      }
      this.close(item.id);
    }

    item.onOk = () => {
      if (onOk) {
        onOk();
      }
      this.close(item.id);
    }

    this.items.set(item.id, item);
  }

  /**
   * Close the confirmation dialog
   *
   * @param {String} id
   */
  @action close (id) {
    this.items.delete(id);
  }

  /**
   * Confirmations items excluding those that have individual component
   *
   * @returns {IConfirmation[]}
   */
  @computed get confirmations () {
    return [...this.items.values()].filter((item) => !item.hasIndividualComponent);
  }
}


interface IConfirmation {
  body: string | ReactNode;
  extra: {[key: string]: any};
  id?: string;
  title?: string;
  okLabel?: string;
  cancelLabel?: string;
  onOk?: () => void;
  onCancel?: () => void;
  hasIndividualComponent?: boolean;
}

// declare class ConfirmStore {
//   list: Map<IConfirmation['id'], IConfirmation>;
//   confirmations: IConfirmation[];

//   get: (id: IConfirmation['id']) => IConfirmation | undefined;
//   open: (item: IConfirmation) => void;
//   close: (id: IConfirmation['id']) => void;
// }

// export default ConfirmStore;
