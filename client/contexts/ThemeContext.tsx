"use client"
import { createContext, useEffect, useState } from "react";
import Cookies from "js-cookie";

export const ThemeContext = createContext({});

export function ThemeContextProvider({ children }: { children: React.ReactNode }) {
    const themeCookie = Cookies.get('theme')
    const [theme, setTheme] = useState(themeCookie === "dark" ? "dark" : "light");
    const setDarkTheme = () => {
        const bodyDiv = document.body
        bodyDiv.classList.add('dark');
        Cookies.set('theme', 'dark');
        setTheme('dark');
    }
    const setLightTheme = () => {
        const bodyDiv = document.body
        bodyDiv.classList.add('light');
        Cookies.set('theme', 'light');
        setTheme('light');
    }

    const toggleTheme = () => {
        if (theme === 'light')
            setDarkTheme();
        else
            setLightTheme();
    }
    return <ThemeContext.Provider value={{ theme, toggleTheme }}>
        {
            children
        }
    </ThemeContext.Provider>
}