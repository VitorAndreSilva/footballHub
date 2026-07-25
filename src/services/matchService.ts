import api from "@/plugins/api"

export default class MatchService {
    async buscarPartidas() {
        const response = await api.get('/matches.json')
        return response.data.matches
    }
}