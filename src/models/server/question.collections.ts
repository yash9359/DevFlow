import {DatabasesIndexType, OrderBy, Permission } from "node-appwrite";

import { db, questionCollection } from "@/models/name";
import { databases } from "./config";

export default async function createQuestionCollection() {
  //  Create Collection
  try {
    await databases.getCollection(db, questionCollection);
    console.log("Question Collection Connected");
  } catch (error) {
    try {
      await databases.createCollection(db, questionCollection, questionCollection, [
        Permission.read("any"),
        Permission.read("users"),
        Permission.create("users"),
        Permission.update("users"),
        Permission.delete("users"),
      ]);
      console.log("Question collection is Created");
    } catch (createError) {
      console.error("Error creating question collection:", createError);
      return;
    }
  }

  
  try {
    await Promise.all([
      databases.createStringAttribute(db, questionCollection, "title", 100, true),
      databases.createStringAttribute(db, questionCollection, "content", 10000, true),
      databases.createStringAttribute(db, questionCollection, "autharId", 50, true),
      databases.createStringAttribute(db, questionCollection, "tags", 50, true, undefined, true),
      databases.createStringAttribute(db, questionCollection, "attachmentId", 50, false),
    ]);
    console.log("Question Attributes created");
  } catch (error) {
    console.log("Question Attributes checked/updated");
  }

  //  Create Indexes(taki searching mai asani ho dbms mai padha tha)
  try {
    await Promise.all([
      databases.createIndex(db, questionCollection, "title", DatabasesIndexType.Fulltext, ["title"], [OrderBy.Asc]),
      databases.createIndex(db, questionCollection, "content", DatabasesIndexType.Fulltext, ["content"], [OrderBy.Asc]),
    ]);
    console.log("Question Indexes created");
  } catch (error) {
    console.log("Question Indexes checked/updated");
  }
}
