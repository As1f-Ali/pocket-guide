import { createContext, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const THEME_KEY = "theme";

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
    
    const [darkMode, setDarkMode] = useState(false);

    const [hydrated, setHydrated] = useState(false);

    useEffect(() => {

        async function loadTheme() {

            try {

                const savedTheme = await AsyncStorage.getItem(THEME_KEY);

                if ( savedTheme !== null ) {
                    setDarkMode(JSON.parse(savedTheme));
                }

            } catch (error) {
                console.log("Failed to load Theme:", error);
            } finally {
                setHydrated(true);
            }
        }

        loadTheme();

    }, []);

    useEffect(() => {
        if (!hydrated) {
            return;
        }

        AsyncStorage.setItem(
            THEME_KEY,
            JSON.stringify(darkMode)
        ).catch((error) => {
            console.log("Failed to save theme:", error)
        });
    }, [darkMode, hydrated])

    function toggleTheme() {
        setDarkMode((currentMode) => !currentMode);
    }

    return (
        <ThemeContext.Provider value={{darkMode, toggleTheme}}>
            {children}
        </ThemeContext.Provider>
    )
}

export function useTheme() {
    return useContext(ThemeContext);
}