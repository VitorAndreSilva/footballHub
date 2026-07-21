import axios from "axios"

const api = axios.create({
    /*baseURL: 'http://api.football-data.org/v4',
    headers: {
        Authorization: `Bearer ${import.meta.env.VITE_FOOTBALL_DATA_API_KEY}`
    }*/
   baseURL: '/public/data'
})

export default api