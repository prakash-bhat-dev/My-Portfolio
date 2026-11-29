import React from 'react'

const Footer = () => {
    return (
        <div>
            <footer className="footer glass">
                <div className="footer-inner flex justify-around  p-10">
                 
                    <p>© 2026 Prakash Bhat. Crafted with ❤️ &amp; vanilla web tech.</p>
                    <div className="footer-links flex gap-10 text-gray-300">
                        <a href="https://github.com/prakash-bhat-dev" className='hover:underline' target="_blank">GitHub</a>
                       
                    </div>
                </div>
            </footer>
        </div>
    )
}

export default Footer
