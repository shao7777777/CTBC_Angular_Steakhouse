import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-contact',
  imports: [CommonModule, RouterLink],
  standalone: true,
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  // 頁首圖片跟大標題
  pageBanner = 'contact-banner.webp'
  bannerTitle = 'Contact Us';
  bannerSub = '聯絡我們';

  // 麵包屑導覽
  breadcrumb = [
    { label: '首頁', link: '/home' },
    { label: '聯絡我們', link: '/contact' }
  ];


  contactInfo = [
    { label: '地址', value: '台南市北區西門路四段533巷77號' },
    { label: '電話', value: '+886-0-0000000' },
    { label: '營業時間', value: '週一至週五 11:00~19:00 / 週六、日 公休' },
  ];

  socialLinks = [
    { icon: 'bi-facebook', url: 'https://www.facebook.com/' },
    { icon: 'bi-twitter', url: 'https://x.com/' },
    { icon: 'bi-instagram', url: 'https://www.instagram.com/' }
  ];
}
