import { Permission } from "node-appwrite";
import { questionAttachmentBucket } from "../name";
import { storage } from "./config";


export default async function getOrCreateStorage() {
    try {
        // agar pehle se hoga to connect karo
        await storage.getBucket(questionAttachmentBucket);
        console.log("storage Connected");

    } catch (error) {
        // nahi hoga to create karo 
        try {
            await storage.createBucket(
                questionAttachmentBucket,
                questionAttachmentBucket,
                [
                    Permission.read("any"),
                    Permission.read("users"),
                    Permission.create("users"),
                    Permission.update("users"),
                    Permission.delete("users"),
                ],
                false,
                undefined,
                undefined,
                ["jpg","png","gif","jpeg","webp","heic"]

            );
            console.log("Storage Created");
            console.log("Storage Created");
        } catch (error) {
            console.error("Error creating storage:",error);
        }
    }
}