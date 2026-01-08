import './App.css'
import {Route, Routes} from "react-router-dom";
import Home from "./containers/Home/Home.tsx";
import Add from "./containers/Add/Add.tsx";
import About from "./containers/About/About.tsx";
import Contacts from "./containers/Contacts/Contacts.tsx";
import ToolBar from "./components/ToolBar/ToolBar.tsx";
import OnePost from "./containers/OnePost/OnePost.tsx";
import EditPost from "./containers/EditPost/EditPost.tsx";

const App = () => {

    return (
        <>
            <ToolBar/>
            <main className='container-fluid'>
                <Routes>
                    <Route path='/' element={(<Home/>)}/>
                    <Route path='/new-post' element={(<Add/>)}/>
                    <Route path='/about' element={(<About/>)}/>
                    <Route path='/contacts' element={(<Contacts/>)}/>
                    <Route path='/posts/:id' element={(<OnePost/>)}>
                        <Route path='edit' element={(<EditPost />)}/>
                    </Route>
                    <Route path='*' element={(<h1 className='text-center text-danger'>Page not found</h1>)}/>
                </Routes>
            </main>

        </>
    )
};

export default App
