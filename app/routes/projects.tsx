import React from 'react'
import CustomLiner from '~/components/CustomLiner'
import OneLiner from '~/components/OneLiner'

const projectCards = Array.from({ length: 6 }, (_, index) => ({
  id: index + 1,
  src: '',
}))

const projects = () => {
  return (
    <div className="flex flex-col min-h-screen gap-4 mt-10"> 
    <OneLiner text='Here are some of my projects, some of them from school and some professional jobs I have taken on my developmend journey.' title='My projects' />
      <div className="grid grid-cols-1 gap-6 px-8 sm:grid-cols-2 lg:grid-cols-3">
        {projectCards.map((project) => (
          <div key={project.id} className="flex flex-col items-center gap-3">
            <img
              src={project.src}
              alt={`Project ${project.id}`}
              className="aspect-square w-full max-w-72 border-4 border-white object-cover pixel-frame-sm"
            />
            <button
              type="button"
              aria-label={`Open project ${project.id}`}
              className="h-12 w-12 border-4 border-white bg-white text-black pixel-frame-sm cursor-pointer"
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default projects