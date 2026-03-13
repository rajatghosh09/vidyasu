export interface CourseState {
    items: CourseItem[];
    loading: boolean;
    error: string | null;
}

export interface CourseItem {
    $id?: string
    coursename: string;
    title: string;
    image: string;
    price: string;
    data: string;
}