export interface EnvironmentConfig {
    env: string;
    isLite: boolean;
    mainServerUrl: string;
    mainServerSecurity: boolean;
    agentUrl: string;
    appTitle: string;
    automationServerUrl?: string;
    automationServerSecurity?: boolean;
    webSocketBasePingInterval: number;
}
