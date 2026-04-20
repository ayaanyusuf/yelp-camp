import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

function Campgrounds() {
  const location = useLocation();
  const [cities, setCities] = useState([]);

  // fetching camps
  async function fetchData() {
    const response = await fetch("http://localhost:3000/campgrounds");
    const data = await response.json();
    setCities(data.data)
  }

  // one fetch on the first load
  useEffect(() => {
    fetchData();
  }, [location])


  return (
    <>
      <h1 className='text-5xl mb-3 ml-2'>All Campgrounds</h1>
      <ul className="ml-2">
        {cities && cities.map((c, idx) => {
          return (<div className='h-51 mb-1 w-5xl flex flex-row gap-2
          bg-gray-100'>
            <img src={c.image}></img>
            <div className='flex flex-col gap-1'>
              <h1
                className='text-xl w-fit'
              >{idx + 1}. {c.title}</h1>
              <h2>{c.location}</h2>
              <p>Price: ${c.price}</p>
              <Link to={`/details/${c._id}`} key={c._id}
                className='w-fit bg-blue-500 text-white px-2 py-1 rounded pb-1.5 hover:bg-blue-400'
              >View Details</Link>
            </div>
          </div>)
        })}
      </ul>
    </>
  )
}

export default Campgrounds;
