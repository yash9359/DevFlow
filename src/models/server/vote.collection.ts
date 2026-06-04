import {Permission} from "node-appwrite"
import { db,voteCollection } from "../name";
import { databases } from "./config";


export default async function createVoteCollection() {
    //  Create Collection if it doesn't exist
    try {
        await databases.getCollection(db, voteCollection);
        console.log("Vote Collection Connected");
    } catch (error) {
        try {
            await databases.createCollection(db, voteCollection, voteCollection, [
                Permission.read("any"),
                Permission.read("users"),
                Permission.create("users"),
                Permission.update("users"),
                Permission.delete("users"),
            ]);
            console.log("Vote Collection created");
        } catch (createError) {
            console.error("Error creating vote collection:", createError);
            return; // Exit if collection creation failed
        }
    }

    //  Create Attributes (independently to handle existing ones)
    try {
        await Promise.all([
            databases.createEnumAttribute(db, voteCollection, 'type', ["answer", 'question'], true),
            databases.createStringAttribute(db, voteCollection, 'typeId', 50, true),
            databases.createEnumAttribute(db, voteCollection, 'voteStatus', ["upvoted", 'downvoted'], true),
            databases.createStringAttribute(db, voteCollection, 'votedById', 50, true),
        ]);
        console.log("Vote Attributes Created");
    } catch (error) {
        // We expect errors here if attributes already exist, so we just log "Connected" or similar
        console.log("Vote Attributes checked/updated");
    }
}