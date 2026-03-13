export interface LeadershipState {
    items: LeadershipItem[];
    loading: boolean;
    error: string | null;
}

export interface LeadershipItem {
    $id?: string
    image: string;
    department: string;
    name: string;
}