const mongoose = require('mongoose');


const productSchema = new mongoose.Schema({
    categorgyId: {
      type:  mongoose.Schema.Types.ObjectId,
      ref: 'CategorySchema',
    },
    BrandId: {
      type:  mongoose.Schema.Types.ObjectId,
      ref: 'BrandSchema',
    },
    ReviewId: {
        type:  mongoose.Schema.Types.ObjectId,
        ref: 'ReviewSchema',
      },
    name: {
      type: String,
      required: true
    },
    price:{
       type:Number,
       required:true
    },
    options:{
        
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'ProductOptionSchema',
          },
  });

const ProductSchema = mongoose.model('product', productSchema);
module.exports= ProductSchema;