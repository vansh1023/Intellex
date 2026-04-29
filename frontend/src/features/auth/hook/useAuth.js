import { useDispatch } from 'react-redux'
import { setError, setLoading, setUser } from '../state/auth.slice'
import { getMe, login, register } from '../service/auth.api'


export const useAuth = async () => {

    const dispatch = useDispatch()

    async function handleRegister({ username, email, password }){
        try {
            dispatch(setLoading(true))
            const data = await register({ username, email, password })
        } catch (err) {
            dispatch(setError(err.response?.data?.message || "Registration failed"))
        } finally {
            dispatch(setLoading(false))
        }
    }

    async function handleLogin({ email, password }){
        try {
            dispatch(setLoading(true))
            const data = await login({ email, password })
            dispatch(setUser(data.user))
        } catch (err) {
            dispatch(setError(err.response?.data?.message || "Login failed"))
        } finally {
            dispatch(setLoading(false))
        }
    }


    async function handleGetMe(){
        try {
            dispatch(setLoading(false))
            const data = await getMe()
            dispatch(setUser(data.user))
        } catch (err) {
            dispatch(setError(err.response?.data?.message || "Unable to fetch user details"))
        } finally {
            dispatch(setLoading(false))
        }
    }


    return { handleRegister, handleLogin, handleGetMe }
}