import type { Metadata } from 'next'
import './globals.css'
import '@mantine/core/styles.css';
import { ColorSchemeScript, MantineProvider, Stack } from '@mantine/core';
import { HeaderMenu } from './components/header';
import { createMantineTheme } from './lib/create-mantine-theme';

const meta: Metadata = {
  title: 'Cinema',
  description: 'Book a cinema ticket online',
}

const theme = createMantineTheme({
  fontFamily: "Geist, sans-serif",
  fontFamilyMonospace: "Geist Mono, sans-serif",
  baseHue: 250,
  baseSaturation: 30,
  colors: {
    primary: [
      "#ecefff",
      "#d5dafb",
      "#a9b1f1",
      "#7a87e9",
      "#5362e1",
      "#3a4bdd",
      "#2c40dc",
      "#1f32c4",
      "#182cb0",
      "#0a259c",
    ],
    secondary: [
      "#e1f8ff",
      "#cbedff",
      "#9ad7ff",
      "#64c1ff",
      "#3aaefe",
      "#20a2fe",
      "#099cff",
      "#0088e4",
      "#0079cd",
      "#0068b6",
    ],
    tertiary: [
      "#ecf4ff",
      "#dce4f5",
      "#b9c7e2",
      "#94a8d0",
      "#748dc0",
      "#5f7cb7",
      "#5474b4",
      "#44639f",
      "#3a5890",
      "#2c4b80",
    ],
  },
})


export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        
      </head>
      <body>
        <MantineProvider defaultColorScheme='dark' theme={theme}>
          <HeaderMenu />
          {children}
        </MantineProvider>
      </body>
    </html>
  )
}