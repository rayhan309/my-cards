import { Suspense } from 'react';
import './App.css'
import Spinner from './cards/Spinner';
import Cards from './cards/cards';
import Users from './users/Users';
import Countryes from './countryes/Countryes';
import Comiunities from './comiunities/Comiunities';

const dataPromiseFunc = () => {
  return fetch("https://fake-json-api.mock.beeceptor.com/users").then(res => res.json())
}

const dataPromise = dataPromiseFunc()

function App() {


  return (
    <>

    <Comiunities></Comiunities>

     <h2 className='text-2xl font-semibold text-gray-700 text-center my-4'>Heloo World!</h2>
    <Suspense fallback={<Spinner></Spinner>}>
    <div className='border-2 border-amber-200 m-5 p-5'>
      <h2 className='text-2xl font-semibold text-pink-200 text-center mt-2.5 mb-3'>Users Photo!</h2>
    <Cards photos={dataPromise}></Cards>
    </div>
    </Suspense>

    <Users></Users>

    <Countryes></Countryes>
    </>
  )
}

export default App
