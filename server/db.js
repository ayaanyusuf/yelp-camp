const mongoose = require('mongoose');
const cities = require('./cities');
const Campground = require('./citiesModel');
const { places, descriptors } = require('./seedHelpers');

const connectDB = () => {
    mongoose.connect('mongodb://127.0.0.1:27017/yelp-camp', {
    }).then(() => {
        console.log("Connected to database");
    }).catch((e) => {
        console.log("ERROR",e)
    })
}

const sample = array => array[Math.floor(Math.random() * array.length)];


async function addCamps() {
    await Campground.deleteMany({});
    for (let i = 0; i < 20; i++) {
        const prices = Math.floor(Math.random() * 100)
        const camp = new Campground({
            title: `${sample(descriptors)} ${sample(places)}`,
            location: `${cities[i].city}, ${cities[i].state}`,
            image:'https://picsum.photos/500/300',
            description:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Laudantium est tempore voluptatem dignissimos corporis magni harum eius in, esse ipsam. Earum ea facilis provident suscipit vero eos numquam possimus natus?",
            price: prices
        });
        await camp.save();
    }
}
addCamps();

module.exports = connectDB