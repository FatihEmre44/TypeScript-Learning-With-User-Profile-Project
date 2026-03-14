import { User } from "./models/user";
import { PageProfile } from "./models/pageprofile";

const user = new User("fatih", "fatih@example.com");
user.showInfo();
user.sharePost("Bugün TypeScript çalışıyorum 🚀");
user.sendFriendRequest("ayse");

console.log("-----------------------");

const page = new PageProfile("Kod Sayfası", "page@example.com", "Education");
page.showInfo();
page.sharePost("Yeni bir TypeScript dersi yayında!");
page.addlike();
page.addlike();
console.log(`Toplam beğeni: ${page.getlikes()}`);