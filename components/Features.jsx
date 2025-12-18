import React from 'react'

const Features = () => {
  return (
  <section className='py-20 px-10 grid  md:grid-cols-3 gap-8'>
        {
          ["Fast","SEO Friendly","Scalable"].map((item)=>(
            <div key={item} className='p-6 shadow rounded'>
               <h3 className='font-bold text-xl mb-2'>{item}</h3>
               <p>Lorem ipsum dolor sit amet consectetur.</p>
            </div>
          ))
        }
  </section>
  )
}

export default Features