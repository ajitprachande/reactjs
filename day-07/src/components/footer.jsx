import React from 'react'
import RegisterComponent from './register.jsx';

function Footer() {
    return (
        <div className='bg-black w-full text-[#B3B3B3]'>
            <RegisterComponent></RegisterComponent>

            <div className='py-15 px-6 text-[RGB(179,179,179)] text-1'>
                Questions? Call <a href="#">143-800-919-1234</a>


                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-5">
                    <div>
                        <ul className="space-y-4 text-sm">
                            <li><a href="#">FAQ</a></li>
                            <li><a href="#">Investor Relations</a></li>
                            <li><a href="#">Privacy</a></li>
                            <li><a href="#">Speed Test</a></li>
                        </ul>
                    </div>
                    <div>
                        <ul className=''>
                            <li><a href="#">Help Center</a></li>
                            <li><a href="#">Jobs</a></li>
                            <li><a href="#">Cookie Preference</a></li>
                            <li><a href="#">Legal Notice</a></li>
                        </ul>
                    </div>
                    <div>
                        <ul className=''>
                            <li><a href="#">Account</a></li>
                            <li><a href="#">Ways to Watch</a></li>
                            <li><a href="#">Corporate Information</a></li>
                            <li><a href="#">Only on Netflix</a></li>
                        </ul>
                    </div>
                    <div>
                        <ul className=''>
                            <li><a href="#">Media Centre</a></li>
                            <li><a href="#">Terms of Use</a></li>
                            <li><a href="#">Contact Us</a></li>
                        </ul>
                    </div>
                </div>

                <p>
                    Netflix India
                </p>
                <p>
                    This page is protected by Google reCAPTCHA to ensure you're not a bot.
                </p>
            </div>

        </div>
    )
}

export default Footer
