import './App.css'
import { Route, Routes  ,Navigate} from 'react-router-dom'
import { Toaster } from 'react-hot-toast' 
import { useEffect } from 'react'

import LoginPage from './screens/login.jsx'
import HomePage from './screens/home.jsx'
import SignupPage from './screens/signup.jsx'
import ChatPage from './screens/chat.jsx'
import NotFound from './screens/404.jsx'

import Header from './components/header.jsx'
import PageLoader from './components/pageLoader.jsx'

import  { useAuthStore } from './store/useAuthstore.js'

function App() {

  const { isAuthenticated , CheckAuth , user , LogOutUser , connectSocket} = useAuthStore()

  useEffect(() => {
    CheckAuth();
  }, [CheckAuth]);

  useEffect(() => {
    if (isAuthenticated && user) {
      connectSocket();
    }
  }, [isAuthenticated, user, connectSocket]);

  if (isAuthenticated) {
    <PageLoader/>
  }
  
  return (
    <div>
      <Toaster 
        position="bottom-right" 
        reverseOrder={false} 
        toastOptions={{
          className: 'bg-base-200 text-base-content rounded-xl shadow-lg border border-base-300',
          duration: 4000,
        }}
      />
      <Header isAuth={isAuthenticated} LogOutUser={LogOutUser} user={user} />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={ isAuthenticated ? <Navigate to="/chat" /> : <LoginPage /> } />
        <Route path="/signup" element={ !isAuthenticated ? <SignupPage/> : <Navigate to="/" /> } />
        <Route path="/chat" element={ isAuthenticated ? <ChatPage /> : <Navigate to="/login" /> } />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  )
}

export default App