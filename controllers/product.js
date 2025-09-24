const Product = require('../models/product');
const Category = require('../models/category');
const Brand = require('../models/brand');
const Review = require('../models/review');
const ProductVariant = require('../models/product');
const ProductOption = require('../models/productVariantOption');

exports.getAllProducts = async (req, res) => {
  try {
    const { 
      handle, 
      category, 
      brand, 
      minRating, 
      maxRating, 
      minPrice, 
      maxPrice, 
      options,   // comma separated values: "Red,Large"
      optionMode // "and" | "or"
    } = req.query;

    const matchStage = {};

    // 1. Handle search (case-insensitive)
    if (handle) {
      matchStage.handle = { $regex: handle, $options: 'i' };
    }

    // 2. Category search
    if (category) {
      const categoryDoc = await Category.findOne({ name: { $regex: category, $options: 'i' } });
      if (categoryDoc) {
        matchStage.categoryId = categoryDoc._id;
      } else {
        return res.json([]); // no match
      }
    }

    // 3. Brand search
    if (brand) {
      const brandDoc = await Brand.findOne({ name: { $regex: brand, $options: 'i' } });
      if (brandDoc) {
        matchStage.brandId = brandDoc._id;
      } else {
        return res.json([]); // no match
      }
    }

    // 🔥 Aggregate pipeline
    const pipeline = [
      { $match: matchStage },

      // Join Review
      {
        $lookup: {
          from: 'reviews',
          localField: 'reviewId',
          foreignField: '_id',
          as: 'review'
        }
      },
      { $unwind: { path: "$review", preserveNullAndEmptyArrays: true } },

      // Join Variants
      {
        $lookup: {
          from: 'productvariants',
          localField: 'variants',
          foreignField: '_id',
          as: 'variants'
        }
      },

      // Join Options inside each Variant
      {
        $lookup: {
          from: 'productoptions',
          localField: 'variants.options',
          foreignField: '_id',
          as: 'variantOptions'
        }
      }
    ];

    // 4. Rating filter
    if (minRating || maxRating) {
      const ratingFilter = {};
      if (minRating) ratingFilter.$gte = parseFloat(minRating);
      if (maxRating) ratingFilter.$lte = parseFloat(maxRating);
      pipeline.push({ $match: { "review.rating": ratingFilter } });
    }

    // 5. Price filter (on variant price)
    if (minPrice || maxPrice) {
      const priceFilter = {};
      if (minPrice) priceFilter.$gte = parseFloat(minPrice);
      if (maxPrice) priceFilter.$lte = parseFloat(maxPrice);
      pipeline.push({ $match: { "variants.price": priceFilter } });
    }

    // 6. Variant Option filter
    if (options) {
      const optionValues = options.split(',').map(v => v.trim());

      if (optionMode === 'and') {
        // all options must match
        pipeline.push({
          $match: {
            $and: optionValues.map(val => ({ "variantOptions.value": val }))
          }
        });
      } else {
        // any option can match (default OR)
        pipeline.push({
          $match: {
            "variantOptions.value": { $in: optionValues }
          }
        });
      }
    }

    const products = await Product.aggregate(pipeline);
    res.json(products);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "An error occurred while searching products" });
  }
};
