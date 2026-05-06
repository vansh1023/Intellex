import { createSlice } from '@reduxjs/toolkit'


const chatSlice = createSlice({
    name: "chat",
    initialState: {
        chats: [],
        messages: [],
        currentChatId: null,
        loading: false,
        error: null
    },
    reducers: {
        setChats: (state, action) => {
            state.chats = action.payload
        },
        setMessages: (state, action) => {
            state.messages = action.payload
        },
        setCurrentChatId: (state, action) => {
            state.currentChatId = action.payload
        },
        setLoading: (state, action) => {
            state.isLoading = action.payload
        },
        setError: (state, action) => {
            state.error = action.payload
        }
    }
})


export const { setChats, setMessages, setCurrentChatId, setLoading, setError } = chatSlice.actions
export default chatSlice.reducer