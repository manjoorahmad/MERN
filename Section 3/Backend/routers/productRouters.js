const express = require('express');
const Model = require('../models/productmodel')

const router = express.Router();


// Post - Add     Post se pehle data add krna hota hai fir Get fetch kro tb [] aisa nhi aayega

router.post('/add', (req, res) => {
    console.log(req.body);

    new Model(req.body).save() 
    .then((result) => {
        res.status(200).json(result);
    }).catch((err) => {
        console.log(err);
        res.status(500).json(err);
    });

});

//  : denote url parameter

router.get('/getbycategory/:category', (req, res) => {
    Model.find({ city : req.params.city })
     .then((result) => {
             res.status(200).json(result);
     }).catch((err) => {
        console.log(err);
        res.status(500).json(err);
    });
    
});




router.get('/getbyid/:id', (req, res) => {
    Model.findById(req.params.id)
    .then((result) => {
        res.status(200).json(result);
    })
    .catch((err) => {
        res.status(500).json(err);
    });
});


// getall
// update
// delete

// Get - Getall

router.get('/getall', (req, res) => {
    
    Model.find()
     .then((result) => {
        res.status(200).json(result);
     }).catch((err) => {
        console.log(err);
        res.status(500).json(err);
     });

});

// Put - Update

router.put('/update/:id', (req, res) => {

    Model.findByIdAndUpdate(req.params.id, req.body, {new: true})
     .then((result) => {
        res.status(200).json(result);
     }).catch((err) => {
        console.log(err);
        res.status(500).json(err);
     });

});

// Delete - Delete

router.delete('/delete/:id', (req, res) => {
    Model.findByIdAndDelete(req.params.id)
     .then((result) => {
        res.status(200).json(result);
     }).catch((err) => {
        console.log(err);
        res.status(500).json(err);
     });


});

module.exports = router;