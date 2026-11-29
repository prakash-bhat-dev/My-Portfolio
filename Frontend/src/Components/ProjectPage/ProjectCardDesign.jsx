import React from 'react'

const ProjectCardDesign = (props) => {
  //  console.log(props)
  return (
    <div className="card cursor-pointer">
              <div className='mb-5'><span className='text-4xl'><img className='w-20' src={props.PorjectsData.projectIcon} alt={props.PorjectsData.projectTitle} loading='lazy' /></span></div>
              <div>
                <h1 className='text-3xl font-semibold mb-4'>{props.PorjectsData.projectTitle}</h1>
                <p>{props.PorjectsData.aboutProject}</p>
                {props.PorjectsData.githubLink && (
                  <a href={props.PorjectsData.githubLink} target="_blank" rel="noopener noreferrer" className='inline-block mt-10 bg-blue-500 rounded-full pr-4 pl-4 pt-2 pb-2 text-xl font-semibold'>GitHub</a>
                )}
                </div>
          </div>
  )
} 

export default ProjectCardDesign