/// <reference types="vite/client" />

interface ImportMetaEnv {
    readonly VITE_API_URL: string;
    VITE_USERNAME: string;
    VITE_PASSWORD: string;
    VITE_COMMERCE: string;
    VITE_POINT_OF_SALE: string;
    VITE_TERMINAL: string;
    VITE_TX_PASSWORD: string;
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}
