import mongoose from "mongoose";
const uri = "mongodb://127.0.0.1:27017/my-bot";
await mongoose.connect(uri);

const dataSchema = new mongoose.Schema({
    data: { type: Map, of: mongoose.Schema.Types.Mixed }
});

export const LinkModel = mongoose.models.Links || mongoose.model('Links', dataSchema);

export async function add_mongo(id, content) {
    try {
        const result = await LinkModel.updateOne(
            { _id: "69e4fbeb08aee865fdd15d98" },
            { $set: { [`data.${id}`]: content } },
            { upsert: true }
        );
        return result;
    } catch (err) {
        console.error("Error MongoDB:", err);
        return null;
    }
}

export async function view() {
    try {
        const res = await LinkModel.findOne({ _id: "69e4fbeb08aee865fdd15d98" });
        return res ? res.data : {}; 
    } catch (e) {
        console.error(e);
        return {};
    }
}