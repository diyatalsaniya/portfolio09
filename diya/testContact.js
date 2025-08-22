import fetch from 'node-fetch';

const testContactForm = async () => {
    const response = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            name: 'Test User',
            email: 'test@example.com',
            message: 'Hello World'
        }),
    });

    const data = await response.json();
    console.log(data);
};

testContactForm();
