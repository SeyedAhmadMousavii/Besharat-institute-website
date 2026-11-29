"use client";

import AuthProvider from "./auth";
import StoreProvider from "./store";

export default function Providers({ children }) {
    return (
        <StoreProvider>
            <AuthProvider>
                {children}
            </AuthProvider>
        </StoreProvider>
    );
}