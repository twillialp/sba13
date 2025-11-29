// In models/Product.js, define a productSchema with the following fields and validation rules:
// name: String, required.
// description: String, required.
// price: Number, required, must be greater than 0.
// category: String, required.
// inStock: Boolean, defaults to true.
// tags: An Array of Strings.
// createdAt: Date, defaults to the current date and time.
// Compile this schema into a model named Product and export it.

const productSchema = new mongoose.Schema({
        name: {
            type: String,
            required: true,
            trim: true
        },
        description: {
            type: String,
            required: true,
        },
        inStock: {
            type: Boolean,
            default: true
        },
        price: {       
            type: Number,
            min: 0 
        },
         tags: {       
            type: [String]
        },
        createdAt: {
            type: Date,
            default: Date.now 
        }
    });

    module.exports = mongoose.model('Product', productSchema);