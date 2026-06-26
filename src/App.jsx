import './App.css'
import Login from './components/Login';
import Profile from './components/Profile';
import UserContetxProvider from './context/userContextProvider';

function App() {

  return (
    <UserContetxProvider>   
       <Login />
       <Profile />
   </UserContetxProvider>
  )
}

export default App;
