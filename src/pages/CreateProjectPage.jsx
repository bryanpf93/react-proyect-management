import axios from "axios"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { _BASE_URL_ } from "../config/api"

function CreateProjectPage () {

    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")

    const navigate = useNavigate()

    const handleSubmit = (e) => {
        e.preventDefault()

        const newProject = {
            title: title,
            description: description,
        }

        axios
            .post(_BASE_URL_+"/projects", newProject)
            .then((response) => {
                console.log(response.data)
                navigate("/projects")
            })
            .catch((err) => {
                console.log(err)
            })
    }

    return (
        <div className="CreateProjectPage">
            <h3>Add Project</h3>

            <form onSubmit={handleSubmit}>

                <label>
                    TITLE: 
                    <input 
                        type="text" 
                        name="title" 
                        placeholder="enter the title" 
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />
                </label>

                <label>
                    DESCRIPTION: 
                    <input 
                        type="text" 
                        name="description" 
                        placeholder="enter the description" 
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />
                </label>

                <button>Create</button>
            </form>

        </div>
    )
}

export default CreateProjectPage