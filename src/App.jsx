import { Provider } from "react-redux"

import store from "./redux/store"

// import Reg from "./thunk/Register"
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
// import DisplayData from "./components/queryDisplay"
// import Users from "./components/pagination"

const queryClient =new QueryClient()
function App() {


  return (
    <>
      <Provider store={store}>

        {/* <QueryClientProvider client={queryClient}>

          <Users />

        </QueryClientProvider> */}

      </Provider>
    
    </>
  )
}

export default App
