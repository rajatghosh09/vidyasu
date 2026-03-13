export interface AuthState {
    loading: boolean;
    error: string | null;
      token: boolean | null;
    role: string | null;
      user: any | null;
}


export interface signupForm {
    firstname: string,
    lastname: string,
    email: string,
    password: string,
}
export interface loginForm {
    email: string,
    password: string,
}