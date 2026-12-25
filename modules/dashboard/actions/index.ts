"use server"

import { getCurrentUser } from "@/modules/auth/actions"
import { db } from "@/prisma/db";


export const getAllPlaygroundForUser = async ()=> {
    const user = await getCurrentUser();
    try{
        const playgrounds = await db.playground.findMany({
            where: {
                userId: user?.id
            },
            include: {
                user: true,
            }
        })
        return playgrounds;
    } catch(error){
        console.log(error);
    }

}