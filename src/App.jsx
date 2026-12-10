import { Provider } from "react-redux"
import Display from "./components/display-data"
import store from "./redux/store"
import Counter from "./components/counter"
import UserDeteals from "./components/userdeteals"
function App() {


  return (
    <>
      <Provider store={store}>
        <Counter />
        <UserDeteals />
        <Display />

      </Provider>
    
    </>
  )
}

export default App
