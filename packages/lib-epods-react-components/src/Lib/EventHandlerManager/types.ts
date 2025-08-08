import { DOMAttributes } from "react";

// check if the type of DOMAttributes interface key is function
type FunctionKeys<T> = {
  [K in keyof T]: T[K] extends (...args: any[]) => any ? K : never;
}[keyof T] &
  string;

export type EventNameEnum<T = Element> = {
  [K in keyof DOMAttributes<T>]: K;
};

export type EventType<T = Element, K extends keyof EventNameEnum = keyof EventNameEnum> = DOMAttributes<T>[K];

export type emitEventType<T, E> = (
    eventType: keyof EventNameEnum<E>,
    id: string | number,
    event: Partial<EventType<T, keyof DOMAttributes<T>>>
  ) => void
  

export type EventHandlersContextType<T = Element, E extends keyof EventNameEnum<T> = keyof EventNameEnum<T>> = {
  eventNames: (keyof EventNameEnum<T>)[],
  emitEvent: emitEventType<T, E>,
};


/**
 * Represents a mapping of event names to their corresponding handler functions
 * for a given DOM element type (`T`). The handler functions receive the event
 * object and an identifier (`id`) that helps track the target element.
 *
 * @template T The type of the DOM element (default: `Element`).
 * @template Y A subset of event names from `DOMAttributes<T>` that are function-based (default: `keyof DOMAttributes<T>`).
 */
export type IEventHandlers<
  T = Element,
  Y = keyof DOMAttributes<T>
> = {
  /**
   * Maps event names (`K`) to their corresponding handler functions.
   * The handler function receives:
   * - `event`: The event object of type `DOMAttributes<T>[K]`.
   * - `id`: A string or number identifying the target element.
   *
   * Example usage:
   * ```tsx
   * const handlers: IEventHandlers<HTMLAnchorElement, keyof CardEventNameEnum> = {
   *   onClick: (event, id) => console.log(`Clicked on ${id}`),
   *   onKeyDown: (event, id) => console.log(`Key pressed on ${id}`),
   * };
   * ```
   */
  [K in Extract<Y, FunctionKeys<DOMAttributes<T>>>]?: (
    event: Parameters<NonNullable<DOMAttributes<T>[K]>>[0],
    id: string | number
  ) => void;
};
