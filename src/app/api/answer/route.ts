import { answerCollection, db } from "@/models/name";
import { databases, users } from "@/models/server/config";
import { NextRequest, NextResponse } from "next/server";
import { ID } from "node-appwrite";
import { UserPrefs } from "@/store/Auth";
import next from "next";
import { data } from "framer-motion/client";

export async function POST(request: NextRequest) {
    try {
        const { questionId, answer, authorId } = await request.json();

        const response = await databases.createDocument(
            db,
            answerCollection,
            ID.unique(),
            {
                content: answer,
                authorId: authorId,
                questionId: questionId,
            },
        );

        // Increase author reputation

        //get prefs

        const prefs = await users.getPrefs<UserPrefs>(authorId);

        //update prefs

        await users.updatePrefs<UserPrefs>(authorId, {
            reputation: Number(prefs.reputation || 0) + 1,
        });

        return NextResponse.json(
            {
                response,
            },
            { status: 201 },
        );
    } catch (error: any) {
        return NextResponse.json(
            {
                error: error?.message || "Error creating answer",
            },
            { status: error?.status || 500 },
        );
    }
}

export async function DELETE(request: NextRequest) {
    try {
        const { answerId } = await request.json();

        const answer = await databases.getDocument(db, answerCollection, answerId);

        const response = await databases.deleteDocument(
            db,
            answerCollection,
            answerId,
        );

        // answer delete hua to abb reputaion km karni hogi

        // getPrefs
        const prefs = await users.getPrefs<UserPrefs>(answer.authorId);

        //updatePrefs

        await users.updatePrefs<UserPrefs>(answer.authorId, {
            reputation: Number(prefs.reputation) - 1,
        });

        return NextResponse.json(
            {
                data: response,
            },
            { status: 200 },
        );
    } catch (error: any) {
        return NextResponse.json(
            {
                error: error?.message || "error in deleting answer",
            },
            { status: error?.status || 500 },
        );
    }
}
