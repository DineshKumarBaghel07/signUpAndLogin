const mongoose = require('mongoose');

const connection = async (url) => {
    try {
        const res = await mongoose.connect(url);
        console.log(res.STATES.connected);
    }
    catch (error) {
        console.log(error);
    }

}

module.exports = connection;