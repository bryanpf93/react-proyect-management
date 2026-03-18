import axios from "axios"
import { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import Loader from "../components/Loader"
import { _BASE_URL_ } from "../config/api"
import AddTask from "../components/AddTask"

function ProjectDetailsPage() {

    const { projectId } = useParams()

    const navigate = useNavigate()

    const [project, setProject] = useState(null)


    useEffect(() => {
        getProject()
    }, [projectId])


    const getProject = () => {
         axios
            .get((_BASE_URL_ + "/projects/" + projectId + "?_embed=tasks"))
            .then((response) => {
                setProject(response.data)
            })
            .catch((err) => {
                console.log(err);
            })
    }

    const HandleDelete = () => {
        axios
            .delete(_BASE_URL_ + "/projects/" + projectId)
            .then(() => {
                navigate("/projects")
            })
            .catch(() => {

            })
    }

    if (project === null) {
        return <Loader />
    }

    return (

        <div className="ProjectDetailsPage">
            <h1>{project.title}</h1>
            <p>{project.description}</p>

            <AddTask projectId={projectId} onRefresh={getProject} />

            {project.tasks.map((taskObj) => {
                return(
                    <div className="TaskCard card" key={taskObj.id}>
                        <h3>{taskObj.title}</h3>
                        <h4>Description: </h4>
                        <p>{taskObj.description}</p>
                    </div>
                )
            })}

            <Link to={`/projects/edit/${project.id}`}>
                <button>Edit</button>
            </Link>

            <Link to="/projects">
                <button>Back to projects</button>
            </Link>

            <button onClick={HandleDelete} >Delete</button>

        </div>
    )
}

export default ProjectDetailsPage