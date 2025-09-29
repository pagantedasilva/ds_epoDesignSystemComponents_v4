# Corporate Skeleton Component

## Overview

The Corporate Skeleton Component is a React component designed to provide a placeholder UI while content is being loaded. It ensures a smooth user experience by displaying skeleton screens that mimic the structure of the actual content.

## Features

- Customizable skeleton shapes and sizes.
- Supports dynamic content loading.
- Lightweight and easy to integrate.

## Props

| Prop Name      | Type              | Description                                                   |
| -------------- | ----------------- | ------------------------------------------------------------- |
| `animation`    | boolean           | Lets you choose whether the skeleton has an animation.        |
| `height`       | string            | Defines the height of the skeleton component.                 |
| `rows`         | number            | Defines the number of sub-elements in the skeleton component. |
| `width`        | string            | Defines the width of the skeleton compoennt.                  |
| `borderRadius` | string            | Defines the border radius of the skeleton component.          |
| `rowHeight`    | string            | Defines the height of each row in the skeleton.               |
| `overrides`    | SkeletonOverrides | Custom overrides for the skeleton component.                  |

## Usage

Import the Skeleton component and use it in your React application:

```tsx
import React, { useEffect, useState } from 'react';
import { Skeleton } from './Components/Skeleton';

const MyComponent = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    {loading ? (
        <>
            <Skeleton height="16px" width="40%" animation />
        </>
    ) : (
        <>
            <span>Content Loaded</span>
        </>
    )}

  );
};

export default MyComponent;
```
