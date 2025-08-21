import { Html } from '@react-three/drei'
import React from 'react'

const Loader = () => {
  return <Html center className='text-xl font-normal text-center'>{progress}% loaded</Html>
}

export default Loader