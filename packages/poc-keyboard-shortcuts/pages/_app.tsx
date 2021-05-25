// import App from 'next/app'
import '../scripts/wdyr';
import { ALL_SHORTCUTS } from '../utils/shortcuts';
import 'tailwindcss/tailwind.css'
import '../utils/styles.css';
import { KeyboardShortcutsProvider } from "../utils/hotkeys-provider";
import { AppProps } from 'next/dist/next-server/lib/router/router';


function MyApp({ Component, pageProps }: AppProps) {
  return (
    <KeyboardShortcutsProvider allShortcuts={ALL_SHORTCUTS}>
      <Component {...pageProps} />
    </KeyboardShortcutsProvider>
  )
}

// Only uncomment this method if you have blocking data requirements for
// every single page in your application. This disables the ability to
// perform automatic static optimization, causing every page in your app to
// be server-side rendered.
//
// MyApp.getInitialProps = async (appContext) => {
//   // calls page's `getInitialProps` and fills `appProps.pageProps`
//   const appProps = await App.getInitialProps(appContext);
//
//   return { ...appProps }
// }

export default MyApp