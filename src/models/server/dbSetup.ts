import { db } from "../name";
import createAnswerCollection from "./answer.collection"
import createQuestionCollection from "./question.collections";
import createCommentCollection from "./comments.collection";
import createVoteCollection from "./vote.collection";
import getOrCreateStorage from "./storageSetup";

import { databases } from "./config";



export default async function getOrcreateDB() {
    try {
        await databases.get(db);
        console.log("Database connected");
    } catch (error) {
        try {
            await databases.create(db, db);
            console.log("database created");
        } catch (error) {
            console.log("Error creating databases", error);
        }
    }

    // create collections
    try {
        await Promise.all([
            createQuestionCollection(),
            createAnswerCollection(),
            createCommentCollection(),
            createVoteCollection(),
        ]);
        console.log("Collections checked/created");
    } catch (error) {
        console.log("Error ensuring collections exist", error);
    }

    return databases;
}