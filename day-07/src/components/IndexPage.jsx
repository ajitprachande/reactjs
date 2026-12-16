import React from 'react'
import './IndexPage.css';
import Header from "./header.jsx";
import MainBody from './mainBody.jsx';
import RegisterComponent from './register.jsx';
import Footer from './footer.jsx';

function IndexPage() {
    return (
        <div className='Index_container'>
            <div className="inner_container">
                <header>
                    <Header></Header>
                </header>
                <section>
                    <MainBody></MainBody>
                    <RegisterComponent></RegisterComponent>
                </section>
            </div>
                    <Footer></Footer>
        </div>
    )
}
export default IndexPage