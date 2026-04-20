import { useParams, Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
function Details() {
    const navigate = useNavigate();  // to use useNavigate
    const { id } = useParams();  // to take params from url
    const [camp, setCamp] = useState({});

    // load camp details
    async function fetching() {
        const res = await fetch(`http://localhost:3000/details/${id}`);
        const data = await res.json();
        setCamp(data.data)
    }
    useEffect(() => {
        fetching();
    }, [id]);


    // delete camp
    async function deleteCamp(e) {
        e.preventDefault();
        const res = await fetch(`http://localhost:3000/${id}/delete`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
            }
        })
        const data = await res.json();
        if (data.success === true) {
            navigate('/');  // navigating to all campgrounds
        }

    }

    return (
        <div className="ml-2 flex flex-col items-center mb-13 mt-7">
            <div className="flex flex-col border-gray-300 border w-120">
                <img src={camp.image} className="w-2xl"></img>
                <div>
                    <h1 className="text-[18px] p-1 font-bold">{camp.title}</h1>
                    <h2 className="text-[15px] text-gray-500 border-t border-gray-300 p-1">{camp.location}</h2>
                    <p className="border-t border-gray-300 p-1">{camp.description}</p>
                    <p className="border-t border-gray-300 p-1">${camp.price}/night</p>
                    <section className="flex gap-5 border-t p-3 justify-center items-center border-gray-300">
                        <button onClick={deleteCamp} className="bg-red-600 hover:bg-red-500 text-white font-semibold hover:text-white 
                py-1 px-1.5 rounded">
                            Delete Camp</button>
                        <Link to={`/details/${id}/edit`} className="cursor-pointer bg-green-600 text-amber-50 rounded-md px-4 py-1  hover:bg-green-500
                        ">Edit</Link>
                    </section>
                </div>
            </div>
        </div>
    )
}

export default Details;