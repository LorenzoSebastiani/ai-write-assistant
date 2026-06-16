export declare const register: (email: string, password: string) => Promise<{
    token: string;
    user: {
        id: number;
        email: string;
        display_name: string;
        avatar_url: string;
        created_at: Date;
        updated_at: Date;
    };
}>;
export declare const login: (email: string, password: string) => Promise<{
    token: string;
    user: {
        id: number;
        email: string;
        display_name: string;
        avatar_url: string;
        created_at: Date;
        updated_at: Date;
    };
}>;
