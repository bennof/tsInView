// spdx-license-identifier: mit
/**
 * Utility to easily mount a Preact component to a DOM element with data-mount attribute.
 * Copyright (c) 2024 Benno Falkner
 */
import { render, h ,  type FunctionComponent } from "preact";

/**
 * Function to easily mount a Preact component to a DOM element with data-mount attribute.
 * It merges any data attributes from the mount element as props to the component.
 * @param mountPoint HTML attribute value to find the mount point (data-mount="mountPoint")
 * @param Component Preact component to mount
 * @param props Props to pass to the component (overrides data attributes)
 * @returns void  
 */

export const easy_mount = (mountPoint:string, Component: FunctionComponent<any>, props: any = {}) => {
  const mountElem = document.querySelector(`[data-mount="${mountPoint}"]`) as HTMLElement | null;
  
  if (!mountElem) {
    console.warn(`Mount point for '${mountPoint}' not found!`)
    return;
  }

  const datasetProps = { ...(mountElem.dataset as DOMStringMap) };
  const mergedProps = { ...datasetProps, ...props };

  render(h(Component, mergedProps), mountElem);
};