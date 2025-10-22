import React from 'react'
import Spinner from '../ui/spinner'
import PersonajeItem from './PersonajeItem'

const PersonajesGrid = ({ items,isLoading}) => {
  return isLoading ?(
    <Spinner />
  ) : (

    <section className='cards'>
     
      {
      items.map((item)=>(

        <PersonajeItem key={item.char_id} item={item}></PersonajeItem>

        )
      )}
    </section>


  )
}

export default PersonajesGrid