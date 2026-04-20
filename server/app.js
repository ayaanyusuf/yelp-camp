const express = require('express');
const Campground = require('./citiesModel');
const cors = require('cors');
const app = express();

const cities = require('./cities');

const corsOption = {
    origin: "http://localhost:5173"
}
app.use(cors(corsOption));
app.use(express.json());



app.get('/campgrounds', async (req, res) => {
    const city = await Campground.find({});
    res.json({
        success: true,
        data: city
    })
})

app.get('/details/:id', async (req, res,next) => {
    const { id } = req.params;
    const camp = await Campground.findById(id);
    if(!camp){
       return next('what')
    }
    res.json({
        success: true,
        data: camp
    })
})

app.post('/addcamps', async (req, res) => {
    const { title, location, image, description, price } = req.body;
    Number(price);
    const newcamp = new Campground({
        title: title,
        location: location,
        image: image,
        description: description,
        price: price,

    })
    await newcamp.save();
})

app.delete('/:id/delete', async (req, res) => {
    const { id } = req.params;
    await Campground.findByIdAndDelete(id);
    res.json({
        success: true
    })

})

app.patch('/:id/edit', async (req, res) => {
    const { id } = req.params;
    const { title, location, image, description, price } = req.body;
    Number(price);
    const camp = await Campground.findByIdAndUpdate(id,
        { title, location, image, description, price },
        { returnDocument: 'after' }
    );
    res.json({
        success: true,
        data: camp
    });

})


app.use((err,req,res,next)=>{
    res.status(404).json({message: 'No Camps'})
})

module.exports = app;