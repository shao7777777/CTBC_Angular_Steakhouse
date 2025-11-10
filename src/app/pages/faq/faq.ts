import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-faq',
  imports: [CommonModule, RouterLink],
  standalone: true,
  templateUrl: './faq.html',
  styleUrl: './faq.css',
})
export class Faq {
  // 頁首圖片跟大標題
  pageBanner = 'FAQ-banner.webp'
  bannerTitle = 'FAQ';
  bannerSub = '常見問題';

  // 麵包屑導覽
  breadcrumb = [
    { label: '首頁', link: '/home' },
    { label: '常見問題', link: '/faq' }
  ];

  faqs = [
    {
      question: '牛排有哪些熟度可以選擇？哪一種最推薦？',
      answer: '我們提供從三分熟（Medium Rare）到全熟（Well Done）共五種熟度選擇。推薦五分熟（Medium），最能平衡肉汁與口感，但您可依個人喜好選擇。',
      expanded: false
    },
    {
      question: '牛排的來源是哪裡？是否有提供產地證明？',
      answer: '我們的牛排主要來自美國、澳洲與西班牙，皆為經認證的高品質肉品，部分高等級品項會提供原產地證明與追溯資料。',
      expanded: false
    },
    {
      question: '是否可以客製化配菜或更換醬料？',
      answer: '當然可以！您可在點餐時告知服務人員，我們提供多種配菜與醬料替換選項，例如蘑菇醬、紅酒醬、蒜味奶油等。',
      expanded: false
    },
    {
      question: '是否接受電話或線上預約？',
      answer: '我們提供線上與電話預約服務，建議假日或特殊節日前提前預約，以避免等候時間過長。',
      expanded: false
    },
    {
      question: '牛排可以打包嗎？是否影響口感？',
      answer: '所有餐點皆可打包，但建議牛排於現場享用以維持最佳口感。若需外帶，我們會特別包裝以減少品質流失。',
      expanded: false
    },
    {
      question: '是否有兒童餐或親子友善設施？',
      answer: '我們提供兒童餐選項，並備有兒童椅與親子餐具，餐廳內也設有簡易遊戲區，讓您安心用餐。',
      expanded: false
    }
  ];

  toggle(index: number) {
    this.faqs[index].expanded = !this.faqs[index].expanded;
  }
}
