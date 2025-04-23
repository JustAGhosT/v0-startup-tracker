// If this file exists, it might be causing the issue
// Let's create a simple version that doesn't import anything problematic
import type { AppProps } from "next/app"
import "@/app/globals.css"

export default function App({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />
}
