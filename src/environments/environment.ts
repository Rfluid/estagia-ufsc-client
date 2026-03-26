
import { EnvironmentConfig } from "./config.model";

export const environment: EnvironmentConfig = {
    env: "production",
    isLite: true,

    mainServerUrl: "undefined",
    mainServerSecurity: false,
    agentUrl: "http://localhost:8001",
    appTitle: "EstagIA UFSC",

    webSocketBasePingInterval: 30000,
};
