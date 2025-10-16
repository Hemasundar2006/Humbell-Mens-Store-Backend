import { Schema, model } from 'mongoose';

const productSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative']
    },
    image: {
      type: String,
      default: 'https://via.placeholder.com/400x500?text=No+Image'
    },
    category: {
      type: String,
      enum: ['tops', 'bottoms', 'outerwear', 'accessories', 'shoes', 'dresses', 'activewear'],
      lowercase: true,
      index: true
    },
    gender: {
      type: String,
      enum: ['men', 'women', 'unisex'],
      lowercase: true,
      index: true
    },
    description: {
      type: String,
      default: ''
    },
    stock: {
      type: Number,
      default: 0,
      min: [0, 'Stock cannot be negative']
    },
    sizes: [{
      type: String,
      enum: ['XS', 'S', 'M', 'L', 'XL', 'XXL']
    }],
    colors: [{
      type: String
    }]
  },
  {
    timestamps: true
  }
);

// Index for efficient filtering
productSchema.index({ category: 1, gender: 1, price: 1 });

export default model('Product', productSchema);

