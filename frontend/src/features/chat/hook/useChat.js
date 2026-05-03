import initializeSocketConnection from '../service/chat.socket'
import { useDispatch } from 'react-redux'
import { setChats, setCurrentChatId, setLoading } from '../state/chat.slice'
import { sendMessage } from '../service/chat.api'

export const useChat = () => {

    const dispatch = useDispatch()


    async function handleSendMessage({ message, chatId }){
        dispatch(setLoading(true))
        const data = await sendMessage({ message, chatId })
        const { chat, aiMessage } = data
        dispatch(setChats((prev) => {
            return {
                ...prev,
                [ chat._id ] : {
                    ...chat,
                    messages: [ {content: message, role: "user"}, aiMessage ]
                }
            }
        }))
        dispatch(setCurrentChatId(chat._id))
    }




    return { initializeSocketConnection, handleSendMessage }
}