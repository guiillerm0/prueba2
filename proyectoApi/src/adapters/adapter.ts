import type { dummy } from "../models/dummy.model"

export const transformDummy = (dum:dummy) => {
    return {
        firstName:dum.firstName,
        lastName:dum.lastName,
        email:dum.email,
        company:dum.company.name
    }
}