import React,{ useState, useEffect} from 'react'
import axios from 'axios'

import './App.css'
import Header from '../src/components/ui/Hearder'
import PersonajesGrid from './components/personajes/PersonajesGRid'


const App = () => {
  const [items,setItems] = useState([])
  const [isLoading,setIsLoading] = useState(true)


  useEffect(()=>{

    const fectItems = async () => {

      const result = await axios.get('/public/data/personajes.json')

      //console.log(result.data)
      setItems(result.data)
      setIsLoading(false)

    }

    fectItems()
  },[])

  return (
    <div className='containter'>
      
      <Header />
      <PersonajesGrid isLoading={isLoading} items={items} />
      
    </div>
  )
}

export default App