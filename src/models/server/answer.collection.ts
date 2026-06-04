import {Permission} from "node-appwrite";
import { db,answerCollection } from "../name";
import { databases } from "./config";



export default async function createAnswerCollection() {
    
    try {
        await databases.getCollection(db, answerCollection);
        console.log("Answer Collection Connected");
    } catch (error) {
        try {
            await databases.createCollection(db, answerCollection, answerCollection, [
                Permission.read("any"),
                Permission.read("users"),
                Permission.create("users"),
                Permission.update("users"),
                Permission.delete("users"),
            ]);
            console.log("Answer Collection is created");
        } catch (createError) {
            console.error("Error creating answer collection:", createError);
            return;
        }
    }

   
    try {
        await Promise.all([
            databases.createStringAttribute(db, answerCollection, 'content', 10000, true),
            databases.createStringAttribute(db, answerCollection, 'questionId', 50, true),
            databases.createStringAttribute(db, answerCollection, 'authorId', 50, true),
        ]);
        console.log("Answer Attributes Created");
    } catch (error) {
        console.log("Answer Attributes checked/updated");
    }
}


