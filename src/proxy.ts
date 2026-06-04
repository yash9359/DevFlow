import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import getOrcreateDB from './models/server/dbSetup'
import getOrCreateStorage from './models/server/storageSetup'

export async function proxy(request: NextRequest) {


    await Promise.all([
        getOrcreateDB(),
        getOrCreateStorage()
    ])


    return NextResponse.next()
}

export const config = {

    /* 
    match all request paths except for the ones that starts with:

    -api
    -_next/static
    -_next/image
    -favicon.ico

    */

    matcher: [
        '/((?!api|_next/static|_next/image|favicon.ico).*)',
    ]
}