import { createContext,useContext } from "react";

export const ThemeContext = createContext({
    themeMode: "light",
    lightTheme:()=>{},
    darkTheme:()=>{},
});

export const ThemeProvider =ThemeContext.Provider
//   custom context
export default function useTheme(){
    return useContext(ThemeContext)
}