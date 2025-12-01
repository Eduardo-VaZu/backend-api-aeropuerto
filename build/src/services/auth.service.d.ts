import type { usuario } from '@prisma/client';
type UserResponse = Omit<usuario, 'password' | 'refresh_token'> & {
    rol?: any;
    area?: any;
};
export declare class AuthService {
    private userRepository;
    private rolRepository;
    constructor();
    login(email: string, password: string): Promise<{
        accessToken: string;
        refreshToken: string;
        user: UserResponse;
    } | null>;
    logout(userId: number): Promise<void>;
    getProfileById(userId: number): Promise<UserResponse>;
    refreshAccessToken(currentRefreshToken: string): Promise<{
        accessToken: string;
        refreshToken: string;
        user: UserResponse;
    } | null>;
}
export {};
//# sourceMappingURL=auth.service.d.ts.map