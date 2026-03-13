export interface BlogState {
    items: BlogItem[];
    loading: boolean;
    error: string | null;
}

export interface BlogItem {
    $id?: string
    title: string;
    description: string;
    image: string;
    data: string;
    $createdAt: string;
}