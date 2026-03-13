import { BaseProfile } from "./base"; // Ana kalıbı (abstract class) içeri alıyoruz

// 'extends' kullanarak BaseProfile'ın tüm özelliklerini miras alıyoruz
export class User extends BaseProfile {
    constructor(username: string, email: string) {
        // super() ile BaseProfile'daki constructor'ı tetikliyoruz
        // Bu sayede 'username' ve 'email' ana sınıfa gönderiliyor
        super(username, email); 
    }

    // BaseProfile içindeki 'abstract sharePost'u burada doldurmak ZORUNDAYIZ
    sharePost(content: string): void {
        console.log(`[Kişisel Duvar] ${this.username}: ${content}`);
    }

    // Sadece bu sınıfa (User) özel ekstra bir yetenek ekleyelim
    sendFriendRequest(toUser: string): void {
        console.log(`[İstek] ${this.username} -> ${toUser} kişisine arkadaşlık isteği gönderdi.`);
    }
}