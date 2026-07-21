import api from "@/plugins/api"

export default class MatchService {
    async buscarPartidas() {
        const response = await api.get('/matches.json')
        console.log(response.data.matches)
        return response.data.matches
    }
}