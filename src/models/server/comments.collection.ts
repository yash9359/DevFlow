import {Permission} from "node-appwrite"
import { db,commentCollection } from "../name";
import { databases } from "./config";


export default async function createCommentCollection() {
  
    try {
        await databases.getCollection(db, commentCollection);
        console.log("Comment Collection Connected");
    } catch (error) {
        try {
            await databases.createCollection(db, commentCollection, commentCollection, [
                Permission.read("any"),
                Permission.read("users"),
                Permission.create("users"),
                Permission.update("users"),
                Permission.delete("users"),
            ]);
            console.log("Comment Collection created");
        } catch (createError) {
            console.error("Error creating comment collection:", createError);
            return;
        }
    }

   
    try {
        await Promise.all([
            databases.createStringAttribute(db, commentCollection, 'content', 10000, true),
            databases.createEnumAttribute(db, commentCollection, 'type', ["answer", 'question'], true),
            databases.createStringAttribute(db, commentCollection, 'typeId', 50, true),
            databases.createStringAttribute(db, commentCollection, 'authorId', 50, true),
        ]);
        console.log("Comment Attributes Created");
    } catch (error) {
        console.log("Comment Attributes checked/updated");
    }
}