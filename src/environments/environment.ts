
import { EnvironmentConfig } from "./config.model";

export const environment: EnvironmentConfig = {
    env: "production",
    isLite: true,

    mainServerUrl: "localhost:8080",
    mainServerSecurity: false,
    agentServerUrl: "localhost:8001",
    agentServerSecurity: false,
    appTitle: "EstagIA UFSC",

    webSocketBasePingInterval: 30000,
};
