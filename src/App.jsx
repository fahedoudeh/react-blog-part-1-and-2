import './App.css'
import { Route, Routes } from 'react-router-dom'
import Navigation from './components/navigation/Navigation'
import HomePage from './pages/home/HomePage'
import NewPostPage from './pages/newPost/NewPostPage'
import NotFoundPage from './pages/notFound/NotFoundPage'
import OverViewPage from './pages/overview/OverviewPage'
import PostPage from './pages/post/PostPage'

function App() {





    return (

        
        <>
            <Navigation />
            <Routes>
                <Route path='/' element={<HomePage />} />
                <Route path='/alle-posts' element={<OverViewPage />} />
                <Route path='/nieuwe-post' element={<NewPostPage />} />
                <Route path='/post/:postId' element={ <PostPage />} />
                <Route path='*' element={<NotFoundPage />} />
            </Routes>
        
        </>
    )
}

export default App
