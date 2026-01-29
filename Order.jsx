import React from 'react';

const Order = () => {
    const bodyStyle = {
        backgroundImage: "url('/CoffeeBean.jpg')",
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
        minHeight: '100vh',
        margin: 0,
        padding: '80px 0',
    };

    const containerStyle = {
        width: '350px',
        margin: '0 auto',
        padding: '25px',
        backgroundColor: 'beige',
        borderRadius: '8px',
    };

    const labelStyle = {
        display: 'block',
        marginHeight: '15px',
        fontWeight: 'bold',
        marginTop: '15px'
    };

    const inputStyle = {
        width: '100%',
        padding: '8px',
        marginTop: '5px',
        border: '1px solid #ccc',
        borderRadius: '4px',
    };

    const textareaStyle = {
        ...inputStyle,
        resize: 'none',
        height: '80px',
    };

    const buttonStyle = {
        width: '100%',
        marginTop: '20px',
        padding: '10px',
        backgroundColor: '#402814',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
    };

    return (
        <div style={bodyStyle}>
            <div style={containerStyle}>
                <h1 style={{ textAlign: 'center' }}><i><b>COFFEE HOUSE</b></i></h1>
                <h2 style={{ textAlign: 'center' }}>Find Your Perfect Morning Ritual</h2>
                <h4 style={{ textAlign: 'center' }}>Tell us how you brew,
                    and we’ll send you a personalized guide and 15% off your first bag.</h4>
                <form onSubmit={(e) => e.preventDefault()}>
                    <label style={labelStyle}>Name</label>
                    <input type="text" style={inputStyle} placeholder="Enter your name" />
                    <label style={labelStyle}>Email</label>
                    <input type="email" style={inputStyle} placeholder="Enter your email" />
                    <label style={labelStyle}>Brew Method</label>
                    <textarea style={textareaStyle} placeholder="How do you brew? (Options: Pour Over, Espresso, French Press, Cold Brew, Drip)"></textarea>
                    <label style={labelStyle}>Flavor Preference</label>
                    <textarea style={textareaStyle} placeholder="What notes do you love? (Options: Nutty/Chocolate, Bright/Fruit, Bold/Dark, Floral)"></textarea>
                    <button type="submit" style={buttonStyle}>Submit</button>
                </form>
            </div>
        </div>
    );
};

export default Order;
