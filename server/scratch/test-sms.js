const axios = require('axios');
const dotenv = require('dotenv');
dotenv.config({ path: '.env' });

const testSMS = async () => {
    const otp = '123456';
    const mobile = '9876543210'; // Replace with a real number for manual test if needed
    
    console.log('Using API Key:', process.env.FAST2SMS_API_KEY);
    
    try {
        const response = await axios.get('https://www.fast2sms.com/dev/bulkV2', {
            params: {
                authorization: process.env.FAST2SMS_API_KEY,
                route: 'q',
                message: `Your OTP is ${otp}`,
                language: 'english',
                numbers: mobile,
            }
        });
        console.log('Response:', response.data);
    } catch (error) {
        console.error('Error:', error.response?.data || error.message);
    }
};

testSMS();
