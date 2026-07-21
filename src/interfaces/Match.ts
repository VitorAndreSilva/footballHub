import { type Team } from "./Team"

export interface Score {
    fullTime: {
        home: number
        away: number
    }
}

export interface Match {
    id: number
    homeTeam: Team
    awayTeam: Team
    score: Score
    utcDate: string
}