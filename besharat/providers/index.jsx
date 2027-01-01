"use client";

import AuthProvider from "./auth";
import StoreProvider from "./store";
import SiteAddons from "@/addons/site-addons";

export default function Providers({ children }) {
    return (

        <StoreProvider>
            <AuthProvider>
                 <SiteAddons>

                    {children}
                 </SiteAddons>
            </AuthProvider>
        </StoreProvider>
    );
}