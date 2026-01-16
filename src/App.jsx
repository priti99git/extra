import './App.css'
import About from './CommonComponent/About'
import Childrenn from './CommonComponent/Childrenn'
import Main from './CommonComponent/Main'
import Child from './Context/Child'
import { UserProvider } from './Context/Parent'
import Data from './custom_Hook/Data'
import Mount from './LifeCycleMethods/Mount'
import { I18nextProvider } from 'react-i18next'
import i18n from "./CommonComponent/i18n"
function App() {
  
  return (
    <>
    <UserProvider>
    {/* <Child/> */}
    {/* <Data/> */}
    {/* <Mount/> */}
    {/* <Childrenn/> */}
   <I18nextProvider i18n={i18n}>
    <Main/>
    </I18nextProvider>
    </UserProvider>
 
    </>
  )
}

export default App
