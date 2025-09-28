import { connect } from 'mongoose';

// Connect to MongoDB
main().catch(err=>console.error(err));

async function main() {
await connect('mongodb://localhost:27017/atida2025');
console.log("Connected to MongoDB...");
}