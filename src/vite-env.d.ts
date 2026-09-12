/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_DIRECTLINE_TOKEN_ENDPOINT?: string
  readonly VITE_DIRECTLINE_SECRET?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
