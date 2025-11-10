import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-news',
  imports: [CommonModule, RouterLink],
  standalone: true,
  templateUrl: './news.html',
  styleUrl: './news.css',
})
export class News {
  // 頁首圖片跟大標題
  pageBanner = 'news-banner.webp'
  bannerTitle = 'Lastest News';
  bannerSub = '最新消息';

  // 麵包屑導覽
  breadcrumb = [
    { label: '首頁', link: '/home' },
    { label: '最新消息', link: '/news' }
  ];

  // news card
  newsList = [
    {
      img: 'flower.webp',
      alt: '母親節優惠',
      date: '2025/05/01',
      title: '母親節限定套餐開賣！',
      desc: '5月特別推出雙人豪華牛排套餐，內含前菜、主餐、甜點與紅酒，敬獻最親愛的媽媽。'
    },
    {
      img: '20off.webp',
      alt: '新品上市',
      date: '2025/04/16',
      title: '週三牛排日，全場八折！',
      desc: '每週三限定活動來了！全品項主餐一律八折，不分時段、不限內用外帶，與親友共享美味牛排的最佳時機！'
    },
    {
      img: 'store.webp',
      alt: '新開幕門市',
      date: '2025/03/01',
      title: '新開幕門市：台中中友店',
      desc: '牛排迷久等了！我們正式進駐中部，台中中友百貨門市盛大開幕，歡迎蒞臨體驗原汁原味的職人牛排饗宴。'
    },
    {
      img: 'ibericoribeye.webp',
      alt: '新品上市',
      date: '2025/02/17',
      title: '頂級伊比利豬肋眼牛排 隆重登場',
      desc: '嚴選西班牙放牧伊比利豬，搭配炭烤香氣，打造本月限定主餐。'
    },
    {
      img: 'interview.webp',
      alt: '媒體報導',
      date: '2025/01/08',
      title: '本店主廚專訪登上《料理職人誌》',
      desc: '從米其林星級餐廳到在地職人精神，深入解析本店對於食材與烹飪的堅持。'
    }
  ];
}
