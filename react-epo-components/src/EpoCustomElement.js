import { CustomElementIs } from "@epo/react-vaadin-components/src/CustomElement";

export const EpoCustomComponent = tagName => class Clazz extends CustomElementIs(tagName) {
  constructor() {
    super();
  }
}