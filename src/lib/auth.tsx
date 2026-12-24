import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import {
    confirmSignIn,
    fetchUserAttributes,
    getCurrentUser,
    signIn,
    signOut,
    type SignInOutput,
} from 'aws-amplify/auth';

type User = { id: string; email: string };
export type SignInStep = SignInOutput['nextStep']['signInStep'];

interface AuthContextType {
    user: User | null;
    isLoading: boolean;
    // Each step returns the next Cognito step; 'DONE' means the user is signed in
    login: (email: string, password: string) => Promise<SignInStep>;
    confirmNewPassword: (newPassword: string) => Promise<SignInStep>;
    confirmTotp: (code: string) => Promise<SignInStep>;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

async function loadUser(): Promise<User | null> {
    try {
        const { userId } = await getCurrentUser();
        const attributes = await fetchUserAttributes();
        return { id: userId, email: attributes.email ?? '' };
    } catch {
        return null;
    }
}

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Restore an existing Cognito session on initial page load
        loadUser()
            .then(setUser)
            .finally(() => setIsLoading(false));
    }, []);

    const handleStep = async ({ isSignedIn, nextStep }: SignInOutput): Promise<SignInStep> => {
        if (isSignedIn) setUser(await loadUser());
        return nextStep.signInStep;
    };

    const login = async (email: string, password: string) =>
        handleStep(await signIn({ username: email, password }));

    const confirmNewPassword = async (newPassword: string) =>
        handleStep(await confirmSignIn({ challengeResponse: newPassword }));

    const confirmTotp = async (code: string) =>
        handleStep(await confirmSignIn({ challengeResponse: code }));

    const logout = async () => {
        await signOut();
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, isLoading, login, confirmNewPassword, confirmTotp, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error("useAuth must be used within an AuthProvider");
    return context;
};
