import { Request, Response } from 'express'
import { StatusCodes } from 'http-status-codes'   
import { catchAsync } from '@/utils/catchAsync'
import authService from '@/services/user'

const login = catchAsync(async (req: Request, res: Response) => {
    if (!req.body.question || !req.body.selectedChatModel) {
        throw new Error('Question and selectedChatModel are required')
    }
    const apiResponse = await authService.getUserByEmail(req.body.question)
    return res.json(apiResponse)
})  

export default {
    login
}