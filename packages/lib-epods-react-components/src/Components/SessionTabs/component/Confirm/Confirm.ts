// @ts-nocheck
import PropTypes from 'prop-types';
import React, { Component } from 'react';
import { Modal } from 'react-bootstrap';
import { Button, Icon } from '@epo/epods-react-components';
import { MoonLoader } from 'halogenium';

import classes from './Confirm.scss';

const KEY_PRESS = 'keypress';

export default class Confirm extends Component {
  constructor (props) {
    super(props);
    this.state = {
      sending: false,
    }
  }

  componentDidMount () {
    document.addEventListener(KEY_PRESS, this.onEnterEvent);
  }

  componentWillUnmount () {
    document.removeEventListener(KEY_PRESS, this.onEnterEvent);
  }

  onEnterEvent = (event) => {
    //On ENTER
    if (event.keyCode === 13) {
      this.onConfirm(event);
    }
    //On ESC
    if (this.props.onCancel && event.keyCode === 27) {
      this.props.onCancel(event);
    }
  };

  onConfirm = (event) => {
    this.setState({
      sending: true
    }, () => {
      return this.props.onOk?.(event);
    });
  }

  onCancel = (event) => {
    return this.props.onCancel?.(event);
  }

  isDisabled = (field) => {
    if (field === 'onOk') {
      return !this.props.onOk || this.state.sending;
    } else if (field === 'onCancel') {
      return !this.props.onCancel || this.state.sending;
    } else if (field === 'onSending') {
      return this.state.sending
    }
    return false;
  }

  render () {
    const { children, title, okLabel, cancelLabel } =
      this.props;
    return (
      <Modal show autoFocus className={classes.root}>
        <Modal.Header>
          <div className={classes.header}>
            <Modal.Title>{title}</Modal.Title>
            <Button
              theme='tertiary'
              onClick={this.onCancel}
              disabled={this.isDisabled('onSending')}
            >
              <Icon icon='close' color='black' />
            </Button>
          </div>
        </Modal.Header>
        <Modal.Body>
          <div className={classes.body}>
            <div className={classes.icon}>
              <Icon icon='report_problem' />
            </div>
            <div>{children}</div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button
            className={classes.confirmButton}
            disabled={this.isDisabled('onOk')}
            onClick={this.onConfirm}
          >
            {okLabel}
            {this.state.sending && (
              <MoonLoader
                size={16}
                className={classes.sending}
              />
            )}
          </Button>
          <Button
            theme='tertiary'
            disabled={this.isDisabled('onCancel')}
            onClick={this.onCancel}
          >
            {cancelLabel}
          </Button>
        </Modal.Footer>
      </Modal>
    );
  }
}

Confirm.propTypes = {
  // Content
  children: PropTypes.oneOfType([PropTypes.array, PropTypes.object]),
  title: PropTypes.string.isRequired,
  // Labels
  okLabel: PropTypes.string.isRequired,
  cancelLabel: PropTypes.string.isRequired,
  // Functions
  onOk: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired,
};

Confirm.defaultProps = {
  title: 'Confirmation',
  okLabel: 'Ok',
  cancelLabel: 'Cancel',
};
