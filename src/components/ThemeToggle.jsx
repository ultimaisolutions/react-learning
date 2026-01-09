import {useState} from 'react'



function ThemeSelection({isDark, setIsDark}){


    return(
        <>
            <p
            className="toggleTheme-button"
            onClick={() => setIsDark(!isDark)}
            >{isDark ? "Dark" : "Light"}
            </p>
        </>
    )
}

export default ThemeSelection;