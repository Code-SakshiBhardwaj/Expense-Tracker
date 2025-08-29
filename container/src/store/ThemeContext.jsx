import React, { useState, createContext, useEffect, useContext } from "react";

const ThemeContext = createContext({ theme:"light", layout:"tab", toggleTheme:()=>{}, toggleLayout:()=>{}});
export const ThemeProvider = ({children}) => {
    const [ theme, setTheme ] = useState(() => 
    localStorage.getItem('theme') || 'light'
);

    const [ layout, setLayout ] = useState(() => 
    localStorage.getItem('layout') || 'tile'
);

useEffect (() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    localStorage.setItem('layout', layout);
}, [theme, layout]);

const toggleTheme = () => {
    setTheme((prev) => (prev === 'light'? 'dark':'light'));
};

const toggleLayout = () => {
    setLayout((prev) => (prev === 'tile'? 'tab':'tile'));
};

return (
    <ThemeContext.Provider value={{ theme, layout, toggleTheme, toggleLayout}}>
        {children}
    </ThemeContext.Provider>
);
};

export const useTheme = () => {
     const context = useContext(ThemeContext);
    console.log('ThemeContext value:', context);
    return useContext(ThemeContext)};
