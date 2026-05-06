import initializeSocketConnection from '../service/chat.socket.js'
import { useDispatch } from 'react-redux'
import { setChats, setCurrentChatId, setLoading, setMessages } from '../state/chat.slice'
import { getChats, getMessages, sendMessage } from '../service/chat.api'

export const useChat = () => {

    const dispatch = useDispatch()


    async function handleSendMessage({ message, chatId }){
        dispatch(setLoading(true))
        const data = await sendMessage({ message, chatId })
        const { chat, aiMessage } = data
        return data;
        // await handleGetChats()
    }


    async function handleGetChats(){
        dispatch(setLoading(true))
        const data = await getChats()
        dispatch(setChats(data.chats))
        dispatch(setLoading(false))
    }


    async function handleGetMessages(chatId){
        dispatch(setLoading(true))
        const data = await getMessages(chatId)
        dispatch(setMessages(data.messages))
        dispatch(setLoading(false))
    }




    return { initializeSocketConnection, handleSendMessage, handleGetChats, handleGetMessages }
}