const mongoose = require("mongoose");

let cached = global.__mongooseConn;
if (!cached) {
    cached = global.__mongooseConn = { conn: null, promise: null };
}

const dbConnect = async () => {
    if (cached.conn) return cached.conn;

    if (!cached.promise) {
        cached.promise = mongoose.connect(process.env.MONGO_URI).then((mongooseInstance) => {
            console.log("Database Connected Successfully");
            return mongooseInstance;
        });
    }

    cached.conn = await cached.promise;
    return cached.conn;
};

module.exports = dbConnect;
