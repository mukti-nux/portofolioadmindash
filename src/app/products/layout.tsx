import { Authenticated } from "@refinedev/core";
import { ThemedLayoutV2 } from "@refinedev/antd";
import React from "react";

export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <Authenticated key="products-layout">
            <ThemedLayoutV2>{children}</ThemedLayoutV2>
        </Authenticated>
    );
}
