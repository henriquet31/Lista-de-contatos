import { createGlobalStyle } from 'styled-components'

const GlobalStyle = createGlobalStyle`
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Inter', sans-serif;
    }

    body {
        background: #020617;
        color: #f8fafc;
    }

    button {
        border: none;
        cursor: pointer;
    }

    input {
        outline: none;
    }
`

export default GlobalStyle