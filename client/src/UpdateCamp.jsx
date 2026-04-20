import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
export default function UpdateCamp() {
    const { id } = useParams();  // to take params from url
    const [newCamp, setNewCamp] = useState({
        title: '',
        location: '',
        image: '',
        description: '',
        price:''
    })

    async function fetching() {
        const res = await fetch(`http://localhost:3000/details/${id}`);
        const data = await res.json();
        setNewCamp(data.data)
    }

    useEffect(() => {
        fetching();
    },[])

    function changeCamp(e) {
        const { name, value } = e.target;
        setNewCamp(prev => ({
            ...prev,
            [name]: value
        }));
    }


    async function updateCamp(e) {
        e.preventDefault();
        const res = await fetch(`http://localhost:3000/${id}/edit`, {
            method: 'PATCH',
            headers: {
                'Content-type': 'application/json'
            },
            body: JSON.stringify(newCamp)
        });

        const data = await res.json();
        const updatedCamp = data.data;
        setNewCamp(updatedCamp);
    }

    console.log(newCamp)
    return (
        <form onSubmit={updateCamp} className="flex flex-col gap-8 items-center">
            <p className='text-3xl my-6 font-bold'>Update Camp</p>
            <input type="text" name="title" value={newCamp.title} onChange={changeCamp} placeholder='Title'
                className='border border-gray-400 p-1 rounded-md w-2xl'
            ></input>
            <input type="text" name="location" value={newCamp.location} onChange={changeCamp} placeholder='Location'
                className='border border-gray-400 p-1 rounded-md w-2xl'
            ></input>
            <input type="text" name="image" value={newCamp.image} onChange={changeCamp} placeholder='Image'
                className='border border-gray-400 p-1 rounded-md w-2xl'
            ></input>
            <input type="text" name="description" value={newCamp.description} onChange={changeCamp} placeholder='Description'
                className='border border-gray-400 p-1 rounded-md w-2xl'
            ></input>
            <input type="number" name="price" value={newCamp.price} onChange={changeCamp} placeholder='$'
                className='border border-gray-400 p-1 rounded-md w-2xl'
            ></input>
            <button className='cursor-pointer bg-green-600 text-amber-50 rounded-md px-1.5 py-1  hover:bg-green-500
                w-fit mb-4'
            >Update Camps</button>
        </form>
    )
}