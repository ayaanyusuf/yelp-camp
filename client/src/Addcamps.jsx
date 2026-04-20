import { useState } from 'react'
export default function Addcamps() {
    const [newCamp, setNewCamp] = useState({
        title:'',
        location:'',
        image:'',
        description:'',
        price:''
    })

    // handling change for inputs and setting them to newCamp 
    function change(e) {
        setNewCamp({
            ...newCamp,
            [e.target.name]: e.target.value
        })
    }

    function add(e) {
        e.preventDefault();
        fetch("http://localhost:3000/addcamps", {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(newCamp)
        });
        setNewCamp({title: '',
        location: '',
        image:'',
        description:'',
        price:null});
    }

    return (
        <div className='flex flex-col items-center'>
            <h1 className='text-3xl my-6 font-bold'>Add Camps</h1>
            <form onSubmit={add} className='flex flex-col gap-8 items-center'>
                <input type='text' name='title' onChange={change} value={newCamp.title} required placeholder='Title'
                    className='border border-gray-400 p-1 rounded-md w-2xl'></input>
                <input type='text' name='location' onChange={change} value={newCamp.location} required placeholder='Location'
                    className='border border-gray-400 p-1 rounded-md w-2xl'></input>
                <input type='text' name='image' onChange={change} value={newCamp.image} required placeholder='Image url'
                    className='border border-gray-400 p-1 rounded-md w-2xl'></input>
                <input type='text' name='description' onChange={change} value={newCamp.description} required placeholder='Description'
                    className='border border-gray-400 p-1 rounded-md w-2xl'></input>
                <input type='number' name='price' onChange={change} value={newCamp.price} required placeholder='$'
                    className='border border-gray-400 p-1 rounded-md w-2xl'></input>
                <button className='cursor-pointer bg-green-600 text-amber-50 rounded-md px-1.5 py-1  hover:bg-green-500
                w-fit mb-4'>Add Campground</button>
            </form>
        </div>
    )
}