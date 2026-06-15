import {
    answerCollection,
    db,
    questionCollection,
    voteCollection,
} from "@/models/name";
import { databases, users } from "@/models/server/config";
import { UserPrefs } from "@/store/Auth";
import { data } from "framer-motion/client";
import { NextRequest, NextResponse } from "next/server";
import { ID, Query } from "node-appwrite";

export async function POST(request: NextRequest) {
    try {
        // grab the data

        const { votedById, voteStatus, typeId, type } = await request.json();

        //list-document

        const response = await databases.listDocuments(db, voteCollection, [
            Query.equal("type", type),
            Query.equal("typeId", typeId),
            Query.equal("votedById", votedById),
        ]);

        const existingVote = response.documents[0];

        let reputationDelta = 0;

        if (!existingVote) {
            // new vote add karo ( matlb undefind aya hoga usko truthy banaya)

            await databases.createDocument(
                db,
                voteCollection,
                ID.unique(),
                {
                    type,
                    typeId,
                    voteStatus,
                    votedById,

                }
            )

            reputationDelta = voteStatus === "upvoted" ? 1:-1;


        }
        else if(existingVote.voteStatus === voteStatus){
            // vote exists so remove reputation as well as vote from vote collection ladle

            await databases.deleteDocument(
                db,
                voteCollection,
                existingVote.$id,
            );

            reputationDelta = voteStatus === "upvoted" ? -1:1


        }
        else{
            // mano upvoted thaa to donwvote pe click kiya to uapdte karna hoga naa
            // reputaion +2 and -2 hogi kyuki mano upadte kiya tha to +1
            // but abb down vote karoge to +1 ko hatao and downvote ka apan -1
            // to -2 smjhe vice versa for upvoted

            await databases.updateDocument(
                db,
                voteCollection,
                existingVote.$id,
                {
                    voteStatus,
                }
            );

            reputationDelta = existingVote.voteStatus === "upvoted" ? -2: +2;
        }


        /// reputation update karo  abb

        if(reputationDelta !==0){

            const QuestionOrAnswer = await databases.getDocument(
                db,

                type === "question" ?questionCollection : answerCollection,
                typeId

            );

            const authorPrefs = await users.getPrefs<UserPrefs>(
                QuestionOrAnswer.authorId
            );

            await users.updatePrefs<UserPrefs>(
                QuestionOrAnswer.authorId,
                {
                    reputation: Number(authorPrefs.reputation)+ reputationDelta,
                }
            )

        }

        // handle vote

        const [upvotes, downvotes] = await Promise.all([
            databases.listDocuments(db, voteCollection, [
                Query.equal("type", type),
                Query.equal("typeId", typeId),
                Query.equal("voteStatus", "upvoted"),
                Query.limit(1),
            ]),

            databases.listDocuments(db, voteCollection, [
                Query.equal("type", type),
                Query.equal("typeId", typeId),
                Query.equal("voteStatus", "downvoted"),
                Query.limit(1),
            ]),
        ]);

        return NextResponse.json(
            {
                data: {
                    document: null,
                    voteResult: upvotes.total - downvotes.total,
                },
                message: "vote handled",
            },
            { status: 200 },
        );
    } catch (error: any) {
        return NextResponse.json(
            {
                error: error?.message || "Error in Voting",
            },
            { status: error?.status || 500 },
        );
    }
}
