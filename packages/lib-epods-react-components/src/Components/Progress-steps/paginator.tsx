import React from 'react';
import { Button } from '../Button';

export const PreviousButton = ({ ...props }) => {
  return (
    <Button theme="secondary" key={props.key} onClick={props.onClick}>
      {props.text ? props.text : 'Previous'}
    </Button>
  );
};

export const NextButton = ({ ...props }) => {
  return (
    <Button theme="secondary" key={props.key} onClick={props.onClick}>
      {props.text ? props.text : 'Next'}
    </Button>
  );
};

export const FinishButton = ({ ...props }) => {
  return (
    <Button theme="tertiary" key={props.key} onClick={props.onClick}>
      {props.text ? props.text : 'Finish'}
    </Button>
  );
};
