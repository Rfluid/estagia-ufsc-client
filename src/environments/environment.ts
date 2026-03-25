import { EnvironmentConfig } from "./config.model";

export const environment: EnvironmentConfig = {
    env: "development",
    isLite: true,
    mainServerUrl: "localhost:3000",
    mainServerSecurity: false,
    appTitle: "angular-base-template",
    webSocketBasePingInterval: 30000,
};
