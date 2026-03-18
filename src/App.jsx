import { Route, Routes } from "react-router-dom";
import NavBar from "./components/NavBar";
import HomePage from "./pages/HomePage";
import ProjectListPage from "./pages/ProjectListPage";
import ProjectDetailsPage from "./pages/ProjectDetailsPage";
import CreateProjectPage from "./pages/CreateProjectPage";
import EditProjectPage from "./pages/EditProjectPage";


function App() {
  
  return (
    <>
        <NavBar/>

        <Routes>
          <Route path="/" element={<HomePage/>} />
          <Route path="/projects" element={<ProjectListPage/>} />
          <Route path="/projects/:projectId" element={<ProjectDetailsPage />} />
          <Route path="/projects/create"  element={<CreateProjectPage/>}/>
          <Route path="/projects/edit/:projectId" element={<EditProjectPage />} />

          <Route path="*" element={<h1> PAGE NOT FOUND</h1>} />
        </Routes>
    </>
  )
}

export default App
