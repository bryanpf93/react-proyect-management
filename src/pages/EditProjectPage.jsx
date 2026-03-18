import axios from "axios"
import { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import { _BASE_URL_ } from "../config/api"

function EditProjectPage( ){

    const { projectId } = useParams()
    const navigate = useNavigate()

    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")

    useEffect(() => {

        axios
            .get(_BASE_URL_+ "/projects/" + projectId)
            .then((response) => {
                setTitle(response.data.title)
                setDescription(response.data.description)
            })
            .catch((err) => {
                console.log(err)
            })
    }, [])


    const handleSubmit = (e) => {
        e.preventDefault()

        const updateProject = {
            title: title,
            description: description,
        }

        axios
            .put(_BASE_URL_+ "/projects/" + projectId, updateProject)
            .then(() => {
                navigate("/projects/" + projectId)
            })
            .catch((err) => {
                console.log(err)
            })
    }

    return (
        <div className="EditProjectPage">
            <form onSubmit={handleSubmit}>

                <label>
                    TITLE:
                    <input 
                        value={title}
                        onChange={(e)=>setTitle(e.target.value)}
                        type="text"
                        name="text"
                    />
                </label>

                <label>
                    DESCRIPTION:
                    <input 
                        value={description}
                        onChange={(e)=>setDescription(e.target.value)}
                        type="text"
                        name="text"
                    />
                </label>

                <button>Update</button>

            </form>
        </div>
    )
    
}

export default EditProjectPage