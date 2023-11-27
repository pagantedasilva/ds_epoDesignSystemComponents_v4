import React from 'react';
import { readFileAsTextAsync } from './readFileAsTextAsync';

export async function fileChangeEventHandler<T>(event: React.ChangeEvent<HTMLInputElement>): Promise<T | null> {
  if (event.target.files?.length !== 1) {
    return Promise.resolve(null);
  }

  const file = event.target.files[0];
  const fileContents = await readFileAsTextAsync(file);
  const contentsJSON = JSON.parse(fileContents) as T;

  // @ts-ignore
  event.target.value = null;

  return contentsJSON;
}
