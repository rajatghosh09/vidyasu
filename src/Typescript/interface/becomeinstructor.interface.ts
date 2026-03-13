export  interface InstructorState {
    item:InstructorItem[];
    loading: boolean;
    error: string | null;
}

export  interface InstructorItem {
    name: string;
    phone: string;
    email: string;
    password: string;
    bio: string;
}