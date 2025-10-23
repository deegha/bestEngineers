import "@/styles/globals.css";
import {ClerkProvider, SignInButton, SignedIn, SignedOut, UserButton} from "@clerk/nextjs";
import type {AppProps} from "next/app";
import {Inter} from "next/font/google";
import {experimental__simple} from "@clerk/themes";
import "@mantine/core/styles.css";
import {createTheme, MantineProvider} from "@mantine/core";
import {NotSignedIn} from "@/components";

const theme = createTheme({});

const inter = Inter({subsets: ["latin"]});

function MyApp({Component, pageProps}: AppProps) {
  return (
    <MantineProvider theme={theme}>
      <ClerkProvider
        appearance={{
          theme: experimental__simple,
        }}
      >
        <header className="flex h-16 items-center justify-end gap-4 p-10">
          <SignedOut>
            <SignInButton />
          </SignedOut>
          <SignedIn>
            <UserButton />
          </SignedIn>
        </header>
        <main className={inter.className}>
          <SignedIn>
            <Component {...pageProps} />
          </SignedIn>
          <SignedOut>
            <NotSignedIn />
          </SignedOut>
        </main>
      </ClerkProvider>
    </MantineProvider>
  );
}

export default MyApp;
