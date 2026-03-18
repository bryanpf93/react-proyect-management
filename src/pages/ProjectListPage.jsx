import axios from "axios"
import { useEffect, useState } from "react"
import Loader from "../components/Loader"
import { _BASE_URL_ } from "../config/api"
import { Link } from "react-router-dom"

function ProjectListPage () {

    const [projects, setProjects] = useState(null)


    useEffect(() => {
        
        /*
        axios
            .get(_BASE_URL + "/projects")
            .then((response) => {
                setProjects(response.data)
            })
            .catch((err) => {
                console.log(err);
                
            })
        */
       
         const getDataProjects = async () => {
            try {
                const response = await axios.get(_BASE_URL_+ "/projects")
                const projectArr = response.data.toReversed()
                setProjects(projectArr)
            }
            catch(err){
                console.log(err)
            }
         }      
         getDataProjects()

    }, [])

    if (projects === null) {
        return <Loader/>
    }

    return (
        <div>
            <h1>Project List Page</h1>
            <h2>Number of Projects: {projects.length}</h2>
            {projects.map((projectObj) => {
                return(
                    <div key={projectObj.id} className="card">
                        <p>{projectObj.title}</p>
                        <p>{projectObj.description}</p>

                        <Link to={`/projects/${projectObj.id}`}>
                            <button>More details</button>
                        </Link>
                    </div>
                )
            })}
        </div>
    )
}

export default ProjectListPage