import {Link} from 'react-router-dom';
export default function Navbar(){
    return(
        <header className='bg-gray-900 text-white flex gap-15 h-14 items-center sticky top-0 pl-3'>
            <h1 className='text-2xl font-bold'>Yelp-Camp 🏕️</h1>
            <div className='w-3xl flex gap-10 text-[19px] text-gray-300'>
                <Link className='hover:underline underline-offset-8 hover:text-white'>Home </Link>
                <Link className='hover:underline underline-offset-8 hover:text-white' to='/'>All Camps </Link>
                <Link className='hover:underline underline-offset-8 hover:text-white' to='/add-camps'>Add Camps </Link>
                <Link className='hover:underline underline-offset-8 hover:text-white'>About</Link>
            </div>
        </header>
    )
}