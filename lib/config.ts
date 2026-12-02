export const CATEGORIES = [
    {
        id: "temp",
        name: "Temperatures",
        c: "#ff7a1a",
        re: /temp/i,
    },

    {
        id: "cfs",
        name: "CFS / Filament",
        c: "#e879f9",
        re: /cfs|boxs?(?!temp)|material|filament|slot|rfid|colou?r|buffer|spool|nozzleMove/i,
    },

    {
        id: "fan",
        name: "Fans & light",
        c: "#f5b942",
        re: /fan|light|led/i,
    },

    {
        id: "print",
        name: "Impression",
        c: "#3ecf8e",
        re: /print|layer|progress|job|file|state|speed|flow|feed|history|plr|pause|used|totalJob|objects?$|exclude/i,
    },

    {
        id: "move",
        name: "Movement",
        c: "#4aa8ff",
        re: /pos|axis|home|move|offset|accel|level|mesh|probe/i,
    },

    {
        id: "sys",
        name: "System & network",
        c: "#94a3b8",
        re: /model|host|version|ip|mac|wifi|ssid|upgrade|firmware|video|webrtc|cam|ai[A-Z]|^ai|err|self|device|^sn|serial|time|power|lan|net|cloud/i,
    },

    {
        id: "other",
        name: "Others",
        c: "#64748b",
        re: /./,
    },
] as const;

export const LABELS = {
    nozzleTemp: "",
    targetNozzleTemp: "",
    maxNozzleTemp: "",
    bedTemp0: "",
    targetBedTemp0: "",
    maxBedTemp: "",
    boxTemp: "",
    targetBoxTemp: "",
    state: "",
    deviceState: ""
};