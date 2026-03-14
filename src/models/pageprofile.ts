import { BaseProfile } from "./base";

export class PageProfile extends BaseProfile {
    private likes: number = 0;
    private category: string;

    constructor(username: string, email: string, category: string) {
        super(username, email);
        this.category = category;
    }

    sharePost(content: string): void {
        console.log(`[Sayfa Duvarı] ${this.username}: ${content}`);
    }

    addlike(): void {
        this.likes++;
        console.log(`[Beğeni] ${this.username} sayfası ${this.likes} beğeni aldı.`);
    }

    getlikes(): number {
        return this.likes;
    }
}
