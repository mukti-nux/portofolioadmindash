"use client";

import { RefineThemes } from "@refinedev/antd";
import { App as AntdApp, ConfigProvider, theme } from "antd";
import Cookies from "js-cookie";
import React, {
  type PropsWithChildren,
  createContext,
  useEffect,
  useState,
} from "react";

type ColorModeContextType = {
  mode: string;
  setMode: (mode: string) => void;
};

export const ColorModeContext = createContext<ColorModeContextType>(
  {} as ColorModeContextType
);

type ColorModeContextProviderProps = {
  defaultMode?: string;
};

export const ColorModeContextProvider: React.FC<
  PropsWithChildren<ColorModeContextProviderProps>
> = ({ children, defaultMode }) => {
  const [isMounted, setIsMounted] = useState(false);
  const [mode, setMode] = useState(defaultMode || "light");

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMounted) {
      const theme = Cookies.get("theme") || "light";
      setMode(theme);
    }
  }, [isMounted]);

  const setColorMode = () => {
    if (mode === "light") {
      setMode("dark");
      Cookies.set("theme", "dark");
    } else {
      setMode("light");
      Cookies.set("theme", "light");
    }
  };

  const { darkAlgorithm, defaultAlgorithm } = theme;

  return (
    <ColorModeContext.Provider
      value={{
        setMode: setColorMode,
        mode,
      }}
    >
      <ConfigProvider
        theme={{
          ...RefineThemes.Blue,
          algorithm: mode === "light" ? defaultAlgorithm : darkAlgorithm,
          token: {
            colorPrimary: "#3b82f6",
            colorBgLayout: "#0f172a",
            colorBgContainer: "#1e293b",
            colorTextBase: "#f1f5f9",
            borderRadius: 6,
          },
          components: {
            Layout: {
              colorBgHeader: "#1e293b",
              colorBgTrigger: "#0f172a",
            },
            Menu: {
              colorItemBgSelected: "#3b82f6",
              colorItemTextSelected: "#ffffff",
              colorBgContainer: "transparent",
            },
            Button: {
              colorPrimary: "#3b82f6",
              borderRadius: 4,
            },
            Card: {
              colorBgContainer: "#1e293b",
              colorBorderSecondary: "#334155",
            },
            Table: {
              colorBgContainer: "#1e293b",
              colorHeaderBg: "#1e293b",
            },
            Input: {
              colorBgContainer: "#0f172a",
              colorBorder: "#334155",
            },
            Select: {
              colorBgContainer: "#0f172a",
              colorBorder: "#334155",
            }
          },
        }}
      >
        <AntdApp>{children}</AntdApp>
      </ConfigProvider>
    </ColorModeContext.Provider>
  );
};
