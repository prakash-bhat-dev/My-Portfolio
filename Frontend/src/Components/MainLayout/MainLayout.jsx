import { lazy, Suspense } from 'react'
const Home = lazy(() => import('../HomePage/Home'))
const About = lazy(() => import('../AboutPage/About'))
const Skills = lazy(() => import('../SkillsPage/Skills'))
const Project = lazy(() => import('../ProjectPage/Project'))
const Contact = lazy(() => import('../ContactPage/Contact'))
import Loading from '../LoadingPage/Loading'

const main = (props) => {


  return (
    <main className="p-2">



        



          {/* Your portfolio sections */}
          <Suspense fallback={<Loading/>}>
            <Home />
            <About />
            <Skills />
            <Project />
            <Contact />
          </Suspense>

        </main>
        )
}

        export default main