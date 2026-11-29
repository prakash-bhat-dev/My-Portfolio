import React from 'react'

const ProjectCardDesign = (props) => {
  //  console.log(props)
  return (
    <div className="card cursor-pointer">
              <div className='mb-5'>
                 {props.PorjectsData.projectIcon && (
                <span className='text-4xl'><img className='w-20' src={props.PorjectsData.projectIcon} alt={props.PorjectsData.projectTitle} loading='lazy' /></span>
                )}
              </div>
              <div>
                <h1 className='text-3xl font-semibold mb-4'>{props.PorjectsData.projectTitle}</h1>
                <p>{props.PorjectsData.aboutProject}</p>
                <div className='flex gap-3'>
                  {props.PorjectsData.live && (
                  <a href={props.PorjectsData.live} target="_blank" rel="noopener noreferrer" className='inline-block mt-10 bg-blue-500 hover:bg-blue-600 rounded-full pr-4 pl-4 pt-2 pb-2 text-xl font-semibold'>live demo</a>
                )}
                {props.PorjectsData.githubLink && (
                  <a href={props.PorjectsData.githubLink} target="_blank" rel="noopener noreferrer" className='inline-block mt-10 bg-blue-500 hover:bg-blue-600 rounded-full pr-4 pl-4 pt-2 pb-2 text-xl font-semibold'>GitHub</a>
                )}
                {props.PorjectsData.viewAll && (
                  <a href={props.PorjectsData.viewAll} target="_blank" rel="noopener noreferrer" className='inline-block mt-10 bg-blue-500 hover:bg-blue-600 rounded-full pr-4 pl-4 pt-2 pb-2 text-xl font-semibold'>View all</a>
                )}
                </div>
                </div>
          </div>
  )
} 

export default ProjectCardDesign