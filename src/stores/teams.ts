import { ref, computed, type Ref } from 'vue'
import { defineStore } from 'pinia'

import type { Team } from '@/interfaces/Team'
import TeamService from '@/services/teamService'

export const useTeamStore = defineStore('teams', () => {
  const service = new TeamService()
  // Store
  const teams: Ref<Team[]> = ref([])
  const loading = ref(true)
  const error = ref('')

  // Actions
  async function getTeams() {
    try {
      teams.value = await service.buscarTimes()
    } catch (e) {
      error.value = `Erro ao buscar times: ${e}`
    } finally {
      loading.value = false
    }
  }

  return {
    teams,
    loading,
    error,
    getTeams
  }
})
