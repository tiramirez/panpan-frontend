/// <reference types="vite/client" />

interface ImportMetaEnv {
    readonly VITE_API: string
    readonly VITE_TRACKING_ENABLED: string
    readonly VITE_COGNITO_USER_POOL_ID: string
    readonly VITE_COGNITO_CLIENT_ID: string
    // add other VITE_ variables here...
}

interface ImportMeta {
    readonly env: ImportMetaEnv
}