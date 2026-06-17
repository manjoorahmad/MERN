const { model, Schema } = require('mongoose')

const mySchema = new Schema({
    brand: { type: String, required: true },
    product: { type: String, required: true, unique: true },
    price: { type: Number },
    category: { type: String }
}, { timestamps: true });

module.exports = model('product', mySchema);