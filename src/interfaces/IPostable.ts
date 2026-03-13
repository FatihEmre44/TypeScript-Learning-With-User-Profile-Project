export interface IPostable { 
    username: string;
    sharePost(content: string): void;
}
