import type { Match } from "@/interfaces/Match";
import MatchService from "@/services/matchService";
import { defineStore } from "pinia";
import { ref, type Ref } from "vue";

export const useMatchStore = defineStore("match", () => {
    const service = new MatchService()
    const matches: Ref<Match[]> = ref([])
    const loading = ref(true)
    const error = ref('')

    async function getMatches() {
        try {
            matches.value = await service.buscarPartidas()
        } catch (e) {
            error.value = `Erro ao buscar partidas: ${e}`
        } finally {
            loading.value = false
        }
    }

    return {
        matches,
        loading,
        error,
        getMatches
    }
})