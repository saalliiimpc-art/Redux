import { Provider } from "react-redux"
import Display from "./components/display-data"
import store from "./redux/store"
import Counter from "./components/counter"
import UserDeteals from "./components/userdeteals"
import Reg from "./thunk/Register"
import Timer from "./components/timer"
function App() {


  return (
    <>
      <Provider store={store}>
      <Reg/>
   
      </Provider>
    
    </>
  )
}

export default App
