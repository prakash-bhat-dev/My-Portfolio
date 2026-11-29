import React, { useState } from 'react'
import { Menu, X } from 'lucide-react'

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false)

    return (
        <header>
            <nav className='navbar-section container fixed m-auto flex justify-between h-25 items-center' aria-label="Primary navigation">
                <div className="logo-container order-2 md:order-1">
                    <p className='font-black text-xl md:text-2xl'>	<span className='bg-linear-to-b from-sky-400 to-blue-600 bg-clip-text text-transparent'>&lt;/</span> Prakash <span className='bg-linear-to-b from-sky-400 to-blue-600 bg-clip-text text-transparent'>Bhat &gt;</span></p>
                </div>
                <div className="tab-item order-1 md:order-2">
                    <button type="button" className='md:hidden menu cursor-pointer' onClick={() => setMenuOpen(true)} aria-label="Open navigation menu" aria-expanded={menuOpen}>
                        <Menu aria-hidden="true" />
                    </button>
                    <div className={`${menuOpen ? 'flex' : 'hidden'} max-[768px]:fixed max-[768px]:top-0 max-[768px]:h-screen navstyle max-[768px]:left-0 navlist max-[768px]:w-[220px] items-center p-10 md:p-0 md:flex flex-col`}>
                        <button type="button" className='w-full flex justify-end pb-10 md:hidden cursor-pointer close' onClick={() => setMenuOpen(false)} aria-label="Close navigation menu">
                            <X aria-hidden="true" />
                        </button>
                        <ul className='flex gap-8 text-xl md:flex-row flex-col'>
                            <li><a href="#home" onClick={() => setMenuOpen(false)} className='inline-block pl-2 pr-2 border-b-4 border-transparent hover:border-[#018FFF]'>Home</a></li>
                            <li><a href="#about" onClick={() => setMenuOpen(false)} className='inline-block pl-2 pr-2 border-b-4 border-transparent hover:border-[#018FFF]'>About</a></li>
                            <li><a href="#skills" onClick={() => setMenuOpen(false)} className='inline-block pl-2 pr-2 border-b-4 border-transparent hover:border-[#018FFF]'>Skills</a></li>
                            <li><a href="#project" onClick={() => setMenuOpen(false)} className='inline-block pl-2 pr-2 border-b-4 border-transparent hover:border-[#018FFF]'>Project</a></li>
                            <li><a href="#contact" onClick={() => setMenuOpen(false)} className='inline-block pl-2 pr-2 border-b-4 border-transparent hover:border-[#018FFF]'>Contact</a></li>
                        </ul>
                    </div>
                </div>
            </nav>
        </header>

    )
}

export default Navbar