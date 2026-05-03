import axios from 'axios'

const chatApiInstance = axios.create({
    baseURL: "http://localhost:3000",
    withCredentials: true
})


export async function sendMessage({ message, chatId }){
    const response = await chatApiInstance.post('/api/chats/message', { message, chatId })
    return response.data
}


export async function getChats(){
    const response = await chatApiInstance.get('/api/chats/')
    return response.data
}

export async function getMessages(chatId){
    const response = await chatApiInstance.get(`/api/chats/${chatId}/messages`)
    return response.data
}


export async function deleteChat(chatId){
    const response = await chatApiInstance.delete(`/api/chats/delete/${chatId}`)
    return response.data
}


export async function deleteMessage(messageId){
    const response = await chatApiInstance.delete(`/api/chats/delete/${messageId}`)
    return response.data
}