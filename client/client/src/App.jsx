import {BrowserRouter,Routes,Route,Navigate} from'react-router-dom'
import {AuthContext, AuthProvider} from'./context/AuthContext'
import Login from'./components/Auth/Login'
import Signup from'./components/Auth/Signup';
import Dashboard from './pages/Dashboard';
import { useContext } from 'react';
function PrivateRoute({children}){
  const {user}=useContext(AuthContext);
  return user? children :<Navigate to ="/login"/>
}
function AppRoutes(){
  const {user}=useContext(AuthContext);
  return(
    
      <Routes>
        <Route path="/" element={user ? <Navigate to ="/dashboard"/> :<Navigate to=
          
          "/Signup"/>}/>
          <Route path="/login" element={<Login/>}></Route>
            <Route path="/signup" element={<Signup/>}></Route>
         
      
          <Route path="/dashboard" element={
            <PrivateRoute>
            <Dashboard/>
             </PrivateRoute>
            }></Route>
          
      </Routes>
      
  )
}
function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
