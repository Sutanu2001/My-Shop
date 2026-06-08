import React from 'react'
import img from "/cart.png"
const Hero = () => {
    return (
        <section>
            <div className="container mx-auto flex px-5 py-12 md:flex-row flex-col-reverse items-center">
                <div className="lg:flex-grow md:w-1/2 lg:pr-24 md:pr-16 flex flex-col md:items-start md:text-left  md:mb-0 items-center text-center">
                    <h1 className=" sm:text-4xl text-3xl mb-4 font-bold">
                        Welcome To Our Sohp </h1>
                    <p className="mb-8 leading-relaxed">
                    we offer a wide range of high-quality products to meet your shopping needs. Whether you're looking for fashion, electronics, home appliances, or any other item.
                    </p>
                
                </div>
                <div className="lg:max-w-lg lg:w-full md:w-1/3 w-full" id='hero-img'>
                    <img
                        className="object-cover object-center rounded p-5"
                        alt="hero"
                        src={img}
                    />
                </div>
            </div>
        </section>
    )
}

export default Hero