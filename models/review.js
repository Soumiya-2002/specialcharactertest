const mongoose = require('mongoose');


const reviewSchema = new mongoose.Schema({
   
    rating: {
      type: Number,
      required: true
    },
    comments: {
        type: String,
      },
  
  });


const ReviewSchema = mongoose.model('review', reviewSchema);
module.exports= ReviewSchema;