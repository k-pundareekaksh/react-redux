import './App.css';
import HomePage from './Components/HomePage';
import Login from "./Components/Login";
import ProfilePage from './Components/ProfilePage';
import { Navigate, Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import HomePageLayout from "./layout/HomePageLayout";
import { useSelector } from 'react-redux';

function App() {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated); // useSelector hook is used to fetch some information from the redux store, and connects our components to the redux store. so whenever this state isAuthenticated gets updated it will rerender our component and our component will subscribe to our store for any info
  return (
    <>
      <Router>
        <div className="App"> 
            <Routes>
              <Route element={isAuthenticated ? <HomePageLayout/> : <Navigate to="/login" />}>
                <Route index element={<HomePage />} />
                <Route path="profile" element={<ProfilePage/>}/>
              </Route>
              <Route path="login" element={!isAuthenticated ? <Login/> : <Navigate to="/" />} />
            </Routes>
            
        </div>
      </Router>
    </>
  )
}

export default App;