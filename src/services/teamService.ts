//import { type Team } from "@/interfaces/Team"
import api from "@/plugins/api"

export default class TeamService {
    /*async buscarTimes () {
        const response: Team[] = await api.get('/teams');
        return response
    }*/
   /*async buscarTimes() {
        return new Promise<Team[]>((resolve) => {
            setTimeout(() => {
                resolve([
                    {
                    "id": 1,
                    "name": "1. FC Köln",
                    //"shortName": "1. FC Köln",
                    "short_name": "KOE",
                    "bridge": "https://crests.football-data.org/1.png",
                    //"address": "Franz-Kremer-Allee 1 Köln 50937",
                    //"website": "http://www.fc-koeln.de",
                    //"founded": 1948,
                    //"clubColors": "Red / White",
                    "stadium": "RheinEnergieSTADION",
                    //"lastUpdated": "2022-02-25T16:49:46Z"
                    },
                    {
                    "id": 2,
                    "name": "TSG 1899 Hoffenheim",
                    //"shortName": "Hoffenheim",
                    "short_name": "TSG",
                    "bridge": "https://crests.football-data.org/2.png",
                    //"address": "Horrenberger Straße 58 Zuzenhausen 74939",
                    //"website": "http://www.achtzehn99.de",
                    //"founded": 1921,
                    //"clubColors": "Blue / White",
                    "stadium": "PreZero Arena",
                    //"lastUpdated": "2022-02-25T16:49:58Z"
                    },
                    {
                    "id": 3,
                    "name": "Bayer 04 Leverkusen",
                    //"shortName": "Leverkusen",
                    "short_name": "B04",
                    "bridge": "https://crests.football-data.org/3.png",
                    //"address": "Bismarckstr. 122-124 Leverkusen 51373",
                    //"website": "http://www.bayer04.de",
                    //"founded": 1904,
                    //"clubColors": "Red / White / Black",
                    "stadium": "BayArena",
                    //"lastUpdated": "2022-02-25T16:43:07Z"
                    },
                    {
                    "id": 4,
                    "name": "Borussia Dortmund",
                    //"shortName": "Dortmund",
                    "short_name": "BVB",
                    "bridge": "https://crests.football-data.org/4.png",
                    //"address": "Rheinlanddamm 207-209 Dortmund 44137",
                    //"website": "http://www.bvb.de",
                    //"founded": 1909,
                    //"clubColors": "Black / Yellow",
                    "stadium": "Signal Iduna Park",
                    //"lastUpdated": "2022-02-25T16:50:16Z"
                    },
                    {
                    "id": 5,
                    "name": "FC Bayern München",
                    //"shortName": "Bayern",
                    "short_name": "FCB",
                    "bridge": "https://crests.football-data.org/5.png",
                    //"address": "Säbenerstr. 51 München 81547",
                    //"website": "http://www.fcbayern.de",
                    //"founded": 1900,
                    //"clubColors": "Red / White / Blue",
                    "stadium": "Allianz Arena",
                    //"lastUpdated": "2024-07-09T17:26:37Z"
                    },
                    {
                    "id": 6,
                    "name": "FC Schalke 04",
                    //"shortName": "Schalke",
                    "short_name": "S04",
                    "bridge": "https://crests.football-data.org/6.png",
                    //"address": "Ernst-Kuzorra-Weg 1 Gelsenkirchen 45891",
                    //"website": "http://www.schalke04.de",
                    //"founded": 1904,
                    //"clubColors": "Blue / White",
                    "stadium": "Veltins-Arena",
                    //"lastUpdated": "2022-11-21T15:12:51Z"
                    },
                    {
                    "id": 7,
                    "name": "Hamburger SV",
                    //"shortName": "HSV",
                    "short_name": "HSV",
                    "bridge": "https://crests.football-data.org/7.png",
                    //"address": "Sylvesterallee 7 Hamburg 22525",
                    //"website": "http://www.hsv.de",
                    //"founded": 1887,
                    //"clubColors": "White / Red / Blue",
                    "stadium": "Volksparkstadion",
                    //"lastUpdated": "2023-02-28T07:57:55Z"
                    },
                    {
                    "id": 8,
                    "name": "Hannover 96",
                    //"shortName": "Hannover",
                    "short_name": "H96",
                    "bridge": "https://crests.football-data.org/8.png",
                    //"address": "Robert-Enke-Straße 1 Hannover 30169",
                    //"website": "http://www.hannover96.de",
                    //"founded": 1896,
                    //"clubColors": "Red / Black",
                    "stadium": "HDI-Arena",
                    //"lastUpdated": "2023-02-28T07:58:51Z"
                    },
                ])
            }, 1500)
        })
    }*/

    async buscarTimes() {
        const response = await api.get('/teams.json')
        return response.data.teams
    }
}