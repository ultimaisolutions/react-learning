import {useState} from 'react'



function ThemeSelection({isDark, setIsDark}){


    return(
        <>
            <button 
            className="toggleTheme-button"
            onClick={() => setIsDark(!isDark)}
            >{isDark ? "Dark" : "Light"}
            </button>
        </>
    )
}

export default ThemeSelection;