import React from "react";
import { useTheme } from "../store/ThemeContext";

const LayoutBox = ({children}) => {
    const {layout} = useTheme();
    return <div className={layout === 'tile'? 'tile':'tab'}>
        {children}
    </div>
}

export default LayoutBox;