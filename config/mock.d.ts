type EnvMap = Record<string, string>;
export interface MockConfig {
    enabled: boolean;
}
export declare function createMockConfig(mode: string, env: EnvMap): MockConfig;
export {};
