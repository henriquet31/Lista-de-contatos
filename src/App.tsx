import { ThemeProvider } from 'styled-components'

import Home from './containers/Home'

import GlobalStyle from './styles/Global'
import theme from './styles/theme'

function App() {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <Home />
    </ThemeProvider>
  )
}

export default App