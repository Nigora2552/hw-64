export interface PostMutation {
    title: string;
    description: string;
    datetime: string;
}

export interface PostAPI {
    id: string;
    title: string;
    description: string;
    datetime: string;
}

export interface PostDataAPI {
    [key: string]: PostMutation;
}