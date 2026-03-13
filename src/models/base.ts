
import { IPostable } from "../interfaces/IPostable";

// Ana kalıp (Soyut sınıf)
export abstract class BaseProfile implements IPostable {
    constructor(
        public username: string,
        protected email: string, // Korumalı veri
        public bio: string = "Hoş geldin!"
    ) {}

    // Her profil farklı paylaşım yapacağı için 'abstract'
    abstract sharePost(content: string): void;

    // Takipçi gösterme gibi ortak bir metot ekleyebilirsin
    showInfo(): void {
        console.log(`Profil: ${this.username}`);
    }
}