import React from 'react';

const LOCAL_STORAGE_KEY = `MY_KEY`;

type UsePersistOnLocalStorageConfig<T, SerializedT> = {
  key?: string;
  data: T;
  serialize: (d: T) => object;
  onLoad: (d: SerializedT) => void;
}
export function usePersistOnLocalStorage<T, SerializedT>({
  data,
  serialize,
  onLoad,
  key = LOCAL_STORAGE_KEY
}: UsePersistOnLocalStorageConfig<T, SerializedT>) {
  const [isSynced, setIsSynced] = React.useState(false);

  React.useEffect(() => {
    if (isSynced) {
      localStorage.setItem(key, JSON.stringify( serialize(data)));
    }
  }, [data]);

  React.useEffect(() => {
    let fromStorage: SerializedT | null = null;
    try {
      const storage = localStorage.getItem(key);
      if (storage) {
        fromStorage = JSON.parse(storage) as SerializedT;
      }
      
    } catch (error) {
      localStorage.removeItem(key)
    }
    
    if (fromStorage) {
      onLoad(fromStorage);
      
    }
    setIsSynced(true);
  }, []);
}

