import React from 'react';

const Home = ({ onNavigate }) => {
    return (
        <>
            {/* HERO */}
            <section className="hero text-white d-flex">
                <div className="container position-relative d-flex flex-column justify-content-center">
                    <h1 className="position-absolute start-50 translate-middle-x mt-4 text-center display-2 text-shadow"
                        style={{ top: 0, fontFamily: "'Pacifico', cursive" }}>Coffee House</h1>
                    <div className="row">
                        <div className="col-lg-6">
                            <p className="fs-5">
                                Our aim is to explore the origins, types, brewing methods,
                                and cultural significance of coffee in various parts of the globe.
                            </p>
                            <p>Coffee is more than just a morning necessity;
                                it is a sophisticated wellness ritual that fuels
                                both the mind and the body. In 2025, scientific
                                consensus highlights coffee as a "super-beverage,"
                                packed with essential antioxidants and life-extending
                                compounds. Whether you are seeking a cognitive edge for
                                a high-performance workday or a long-term strategy for
                                healthy aging, the simple act of brewing a cup offers a
                                profound impact on your daily well-being. </p>
                            <a href="#best-sellers" className="btn mt-3" style={{ backgroundColor: '#2b1b14', color: 'antiquewhite' }}>Get Started</a>
                        </div>
                    </div>
                </div>
            </section>

            {/* BEST SELLERS */}
            <section id="best-sellers" className="py-5 text-center" style={{ backgroundColor: '#ECD4A1' }}>
                <div className="container">
                    <h2 className="mb-2" style={{ color: 'black' }}><b>Best Sellers</b></h2>
                    <p className="mb-4" style={{ color: 'black' }}>Discover our most popular blends that are loved by coffee enthusiasts worldwide</p>
                    <div className="row g-4 justify-content-center">

                        <div className="col-md-4 col-lg-3">
                            <div className="card h-100">
                                <img src="/coffeepic1.jpg"
                                    className="card-img-top"
                                    style={{ height: '420px', objectFit: 'cover' }}
                                    alt="Espresso Con Panna" />
                                <div className="card-body" style={{ backgroundColor: '#f5efe6' }}>
                                    <h5 className="card-title">Espresso Con Panna</h5>
                                    <p>₹300</p>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4 col-lg-3">
                            <div className="card h-100">
                                <img src="/coffeepic2.jpg"
                                    className="card-img-top"
                                    style={{ height: '420px', objectFit: 'cover' }}
                                    alt="Takeaway Coffee" />
                                <div className="card-body" style={{ backgroundColor: '#f5efe6' }}>
                                    <h5 className="card-title">Takeaway Coffee<br /> (Hot Brew)</h5>
                                    <p>₹150</p>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4 col-lg-3">
                            <div className="card h-100">
                                <img src="/coffeepic3.jpg"
                                    className="card-img-top"
                                    style={{ height: '420px', objectFit: 'cover' }}
                                    alt="Caffè Latte" />
                                <div className="card-body" style={{ backgroundColor: '#f5efe6' }}>
                                    <h5 className="card-title">Caffè Latte <br />(Latte Art – Rosetta)</h5>
                                    <p>₹350</p>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* DELIVERY */}
            <section className="delivery d-flex align-items-center text-white">
                <div className="container">
                    <h2>Coffee Delivered to Your Door</h2>
                    <p>Fresh coffee on your schedule.</p>
                    <button className="btn btn-outline-light" onClick={() => onNavigate('order')}>Subscribe</button>
                </div>
            </section>

            {/* ABOUT */}
            <section id="about" className="py-5 text-center" style={{ backgroundColor: '#a27a4f' }}>
                <div className="container">
                    <h2 style={{ color: 'black' }}>About Us, Our Story</h2>
                    <p className="mt-3" style={{ color: 'black' }}>
                        At Coffee House, every cup tells a story.
                        From farm to cup, we source premium beans
                        and roast them with care.
                    </p>
                    <p style={{ color: 'black' }}>At Coffee House, we believe coffee is more than a beverage.
                        It’s a moment of pause, a spark of creativity, and a ritual that brings people together.
                        Our journey begins with carefully sourced beans from sustainable farms around the world.
                        Each blend is thoughtfully roasted to highlight its unique character, from bold and intense
                        flavors to smooth and comforting notes. We are passionate about quality, craftsmanship,
                        and consistency in every cup we serve.
                        Whether you’re starting your day, fueling your ideas, or unwinding with friends,
                        Coffee House is your space to slow down and savor the experience. From farm to cup,
                        we are committed to delivering coffee that inspires, energizes, and connects.</p>
                </div>
            </section>

            {/* Feedback */}
            <section className="py-5 text-center"
                style={{
                    backgroundImage: "url('/opinionwallpaper.png')",
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                }}>
                <div className="container">
                    <h2 className="mb-5 text-white">What Our Customers Say</h2>
                    <div className="row g-4">
                        <div className="col-md-4">
                            <div className="card p-4 bg-white bg-opacity-75 shadow">
                                “The Coffee House Blend is my go-to every morning!
                                Smooth, never bitter. It's the perfect way to start my day.”
                                <br /><strong>- David</strong>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="card p-4 bg-white bg-opacity-75 shadow">
                                “I love the espresso blend! It's bold but not overpowering,
                                and it makes the best lattes.”
                                <br /><strong>- Shara</strong><br />
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="card p-4 bg-white bg-opacity-75 shadow">
                                “The subscription service is a game-changer!
                                Fresh coffee delivered right to my door.”
                                <br /><strong>- Dev</strong><br />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/*Contact*/}
            <section id="contact" className="py-5" style={{ backgroundColor: '#E6CFA3' }}>
                <div className="container">
                    <h2 className="text-center mb-4" style={{ color: 'black' }}><b>Contact Us</b></h2>
                    <p className="text-center mb-4" style={{ color: 'black' }}>
                        Have a question, feedback, or just want to talk coffee?<br /> We’d love to hear from you.</p>
                    <p className="text-center" style={{ color: 'black' }}>
                        <b>Visit:</b> 123 Brew Street, Coffee City, CC 45678
                        <b>|</b>
                        <b>Call:</b> +1 234 567 890
                        <b>|</b>
                        <b>Email:</b> hello@coffeehouse.com
                    </p>
                </div>
            </section>
        </>
    );
};

export default Home;
