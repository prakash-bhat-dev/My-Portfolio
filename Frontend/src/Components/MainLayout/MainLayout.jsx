import React from 'react'
import Home from '../HomePage/Home'
import About from '../AboutPage/About'
import Skills from '../SkillsPage/Skills'
import Project from '../ProjectPage/Project'
import  Contact  from '../ContactPage/Contact'
import {Helmet} from 'react-helmet-async'
const main = (props) => {


  return (
    <main className="p-2">

      <Helmet>
        <title>Prakash Bhat | Frontend & MERN Stack Developer</title>

        <meta
          name="description"
          content="Prakash Bhat is a developer from Nepal building modern, responsive and interactive web applications using React, JavaScript and the MERN stack."
        />

        <meta name="keywords"
          content="Prakash Bhat, Frontend Developer Nepal, React Developer Nepal, MERN Stack Developer, JavaScript Developer"
        />

        <meta name="author" content="Prakash Bhat" />

        <meta name="robots" content="index, follow" />

        <link
          rel="canonical"
          href="https://prakashbhat.netlify.app/"
        />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:title"
          content="Prakash Bhat | Frontend Developer"
        />
        <meta property="og:description"
          content="Explore the portfolio and projects of Prakash Bhat, a developer from Nepal."
        />
        <meta property="og:url"
          content="https://prakashbhat.netlify.app/"
        />
        <meta property="og:image"
          content="https://prakashbhat.netlify.app/og-image.png"
        />

        {/* Twitter */}
        <meta name="twitter:card"
          content="summary_large_image"
        />
        <meta name="twitter:title"
          content="Prakash Bhat | Frontend Developer"
        />
        <meta name="twitter:description"
          content="Explore my web development projects and skills."
        />
        <meta name="twitter:image"
          content="https://prakashbhat.netlify.app/og-image.png"
        />

        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "Prakash Bhat",
            "url": "https://prakashbhat.netlify.app/",
            "jobTitle": "Frontend Developer",
            "description": "Developer from Nepal building modern web applications."
          })}
        </script>

      </Helmet>

      {/* Your portfolio sections */}
      <Home />
      <About />
      <Skills />
      <Project />
      <Contact />

    </main>
  )
}

export default main