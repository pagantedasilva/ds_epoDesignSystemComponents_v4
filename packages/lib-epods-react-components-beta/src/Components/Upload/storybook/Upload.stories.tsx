import React, {useRef} from 'react';
import { UploadDoc as Upload, IPropTypes } from './UploadDoc';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';

export default {
  title: 'Form/Upload',
  component: Upload,
  argTypes: {
    ...getStorybookBaseTableConfig,
  },
  parameters: {
    docs: {
      source: {
        // type: 'code' // It shows all code of story not only the button definition
      },
      description: {
        component: '',
      },
    },
  },
};

function useInterval(callback: any, delay: number | null) {
  const savedCallback = React.useRef(() => { });
  // Remember the latest callback.
  React.useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);
  // Set up the interval.
  React.useEffect((): any => {
    function tick() {
      savedCallback.current();
    }
    if (delay !== null) {
      let id = setInterval(tick, delay);
      return () => clearInterval(id);
    }
  }, [delay]);
}

// useFakeProgress is an elaborate way to show a fake file transfer for illustrative purposes. You
// don't need this is your application. Use metadata from your upload destination if it's available,
// or don't provide progress.
function useFakeProgress(): [number, () => void, () => void] {
  const [fakeProgress, setFakeProgress] = React.useState(0);
  const [isActive, setIsActive] = React.useState(false);
  function stopFakeProgress() {
    setIsActive(false);
    setFakeProgress(0);
  }
  function startFakeProgress() {
    setIsActive(true);
  }
  useInterval(
    () => {
      if (fakeProgress >= 100) {
        stopFakeProgress();
      } else {
        setFakeProgress(fakeProgress + 10);
      }
    },
    isActive ? 500 : null,
  );
  return [fakeProgress, startFakeProgress, stopFakeProgress];
}

export const Default = () => {
  const [list, setList] = React.useState<any>([]);
  const [
    progressAmount,
    startFakeProgress,
    stopFakeProgress,
  ] = useFakeProgress();

  // const onUploadHandler = (event: { xhr: XMLHttpRequest; files: any }) => {
  //   console.log('files', files);
  //
  //   startFakeProgress();
  //   const regex = /(<([^>]+)>)/gi;
  //   setList([...list, { type: 'positive', text: event.xhr.response.replace(regex, '') }]);
  //   // props.onUpload && props.onUpload(event);
  // }

  const uploadFile = async (uploadFile) => {
    let formData = new FormData();
    formData.append('uploadFile', uploadFile);

    const response = await fetch(`/uploadFile`,
      {
        method: 'POST',
        body: formData
      },
    );
  };

  const onUploadHandler = ({ files }) => {
    const [file] = files;
    const fileReader = new FileReader();

    console.log('uploaded Files', files);

    fileReader.onload = (e) => {
      console.log('on load', e.target.result);
      uploadFile(e.target.result);
    };
    fileReader.readAsDataURL(file);
  };

  // const onErrorHandler = (event: { xhr: XMLHttpRequest; files: any }) => {
  //   const regex = /(<([^>]+)>)/gi;
  //   setList([...list, { type: 'negative', text: event.xhr.response.replace(regex, '') }]);
  //   // props.onError && props.onError(event);
  // };

  return <div style={{display: 'flex', justifyContent: 'center', width: 700}}>
    <Upload
      name="defaultUpload"
      accept="image/*"
      url="upload"
      uploadHandler={onUploadHandler}
    />
  </div>
}

export const UploadMaxSizeExceeded = () => {
  return <div style={{display: 'flex', justifyContent: 'center', width: 700}}>
    <Upload name="uploadErrorMessage" accept="image/*" maxFileSize={60000} />
  </div>
}

// Sample from here, https://codesandbox.io/s/silent-wave-e8xgr
export const UploadSample = () => {
  const onUpload = () => {
    console.log('Upload succeeded');
  }

  return <div style={{display: 'flex', justifyContent: 'center', width: 700}}>
    <Upload
      name="demo[]"
      url="./upload.php"
      onUpload={onUpload}
      multiple accept="image/*"
      maxFileSize={1000000}
    />
  </div>
}