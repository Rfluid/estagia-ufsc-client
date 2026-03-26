export interface EnvironmentConfig {
    env: string;
    isLite: boolean;
    mainServerUrl: string;
    mainServerSecurity: boolean;
    agentServerUrl: string;
    agentServerSecurity: boolean;
    appTitle: string;
    automationServerUrl?: string;
    automationServerSecurity?: boolean;
    webSocketBasePingInterval: number;
}
