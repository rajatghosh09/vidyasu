export interface ContactState {
    items: ContactItem[];
    loading: boolean;
    error: string | null;
}

export interface ContactItem {
   name: string;
    email: string;
    subject: string;
    message: string;
}