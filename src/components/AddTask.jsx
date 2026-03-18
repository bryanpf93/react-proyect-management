import axios from "axios";

import { _BASE_URL_ } from "../config/api";
import { useState } from "react";

function AddTask ({projectId, onRefresh}) {

    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")

    const handleSubmit = (e) => {
        e.preventDefault()

        const id = parseInt(projectId)

        const newTask = {
            title: title,
            description: description,
            projectId: id,
        }

        axios
            .post(_BASE_URL_+ "/tasks", newTask)
            .then((response) => {
                console.log(response)
                onRefresh()
                setTitle("")
                setDescription("")
            })
            .catch((err) => {
                console.log(err)
            })

    }



    return(

        <div className="AddTask">
            <h3>Add New Task</h3>
            <form onSubmit={handleSubmit}>

                <label>
                    Title: 
                    <input 
                        name="text"
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    
                    />
                </label>
                
                <label>
                    Description: 
                    <textarea 
                        name="description"
                        type="text"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    
                    />
                </label>

                <button>Create</button>


            </form>
        </div>    
    )
}

export default AddTask