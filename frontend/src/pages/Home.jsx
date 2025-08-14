import { useNavigate } from 'react-router-dom'
import coderImage from '../assets/coder2.jpeg'
import { useContext } from 'react'
import { AppContext } from '../context/AppContext'

const Home = () => {
    const navigate = useNavigate()
    let { userName } = useContext(AppContext)
    return (
        <>
            <div className='grid place-items-center'>
                <div className='w-48 h-48 mt-10'>
                    <img src={coderImage} alt="coderImage" className='h-full w-full rounded-[100px]' />
                </div>
                <div className='text-center'>
                    <h1 className='text-3xl my-4'>
                        Hey {userName ? <span>{userName} ! 👋</span> : <span>Coder! 👋</span>}
                    </h1>
                    <h2 className='font-bold text-3xl my-4'>Welcome to our Plateform !</h2>
                    <p className='my-4'>
                        Helping coders grow from curiosity to mastery — one challenge, one breakthrough at a time.
                    </p>
                    <button
                        onClick={() => navigate('/getstarted')}
                        className='px-5 py-2 border rounded-2xl cursor-pointer'
                    >Get Started →</button>
                </div>
            </div>
        </>
    )
}

export default Home