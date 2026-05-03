import { Router } from 'express'
import { authUser } from '../middlewares/auth.middleware'
import { deleteChat, deleteMessage, getChats, getMessages, sendMessage } from '../controllers/chat.controller'


export const chatRouter = Router()


chatRouter.post('/message', authUser, sendMessage)

chatRouter.get('/', authUser, getChats)

chatRouter.get('/:chatId/messages', authUser, getMessages)

chatRouter.delete('/delete/:chatId', authUser, deleteChat)

chatRouter.delete('/delete/:messageId', authUser, deleteMessage )