import React from 'react'

function Baner() {
  return (
    <div className='h-[20vh] md:h-[80vh] bg-cover flex items-end ' style={{backgroundImage: 'url(https://disney.images.edge.bamgrid.com/ripcut-delivery/v2/variant/disney/7b350a2f-0b3e-4033-8125-34c4d67e3bbe/compose?aspectRatio=1.78&format=webp&width=1200)'}}>
        <div className='text-white text-xl text-center w-full  bg-gray-900/60 p-4 '>Avengers Endgame</div>
    </div>
  )
}

export default Baner