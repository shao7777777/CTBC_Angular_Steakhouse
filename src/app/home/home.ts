import { Component, HostListener, AfterViewInit, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { SlickCarouselModule } from 'ngx-slick-carousel';

@Component({
  selector: 'app-home',
  imports: [CommonModule, RouterLink, SlickCarouselModule],
  standalone: true,
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  // banner
  bannerImg = 'banner.webp';

  // 輪播圖片資料
  bannerSlides = [
    { image: 'banner.webp', alt: '美味牛排' },
    { image: 'banner2.webp', alt: '美味牛排' },
    { image: 'banner3.webp', alt: '美味牛排' },
    { image: 'banner4.webp', alt: '美味牛排' },
    { image: 'banner5.webp', alt: '美味牛排' }
  ];

  // Slick 設定
  slideConfig = {
    slidesToShow: 1,
    slidesToScroll: 1,
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false,
    // adaptiveHeight: true // 根據當前 slide 調整高度
  };

  // 滾動觸發 animate
  // ngAfterViewInit(): void {
  //   setTimeout(() => {
  //     const animatedElements = document.querySelectorAll('.animate-item');

  //     const observer = new IntersectionObserver(entries => {
  //       entries.forEach(entry => {
  //         const el = entry.target as HTMLElement;
  //         const animationClass = el.dataset['animate'] || 'animate__fadeInUp';

  //         if (entry.isIntersecting) {
  //           // 移除 class 以便重新觸發動畫
  //           el.classList.remove('animate__animated', animationClass, 'visible');
  //           void el.offsetWidth; // 強制重繪

  //           // 重新加入動畫 class
  //           el.classList.add('animate__animated', animationClass, 'visible');
  //         } else {
  //           // 離開視口後移除動畫 class（允許再次觸發）
  //           el.classList.remove('animate__animated', animationClass, 'visible');
  //         }
  //       });
  //     }, {
  //       threshold: 0.1
  //     });

  //     animatedElements.forEach(el => observer.observe(el));
  //   }, 10); // 建議時間不需要 500ms，10~50ms 已足夠
  // }

  private animatedElements: HTMLElement[] = [];

  constructor(private el: ElementRef) { }

  ngAfterViewInit(): void {
    // 抓取所有動畫元素
    this.animatedElements = Array.from(document.querySelectorAll('.animate-item')) as HTMLElement[];
    this.checkAnimations(); // 初始時檢查一次（如果畫面一開始就有）
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.checkAnimations();
  }

  private checkAnimations(): void {
    const windowHeight = window.innerHeight;
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;

    this.animatedElements.forEach(el => {
      const rect = el.getBoundingClientRect();
      const elementTop = rect.top + scrollTop;
      const elementVisible = 100; // 出現多少像素就觸發動畫

      const animationClass = el.dataset['animate'] || 'animate__fadeInUp';

      if (scrollTop + windowHeight > elementTop + elementVisible &&
        scrollTop < elementTop + el.offsetHeight) {
        // 元素進入視口
        if (!el.classList.contains('visible')) {
          el.classList.remove('animate__animated', animationClass, 'visible'); // 保險清除
          void el.offsetWidth; // 強制重繪
          el.classList.add('animate__animated', animationClass, 'visible');
        }
      } else {
        // 離開視口，移除 class
        el.classList.remove('animate__animated', animationClass, 'visible');
      }
    });
  }

  // news
  newsList = [
    {
      image: 'news1.webp',
      title: '母親節限定套餐登場！',
      date: '2025-05-01',
      link: '/news'
    },
    {
      image: 'news2.webp',
      title: '週三牛排日，全場八折！',
      date: '2025-04-16',
      link: '/news'
    },
    {
      image: 'news3.webp',
      title: '新開幕門市：台中中友店',
      date: '2025-03-01',
      link: '/news'
    }
  ];

  // quote
  quoteImages = [
    'steak3.webp',
    'steak3.webp',
    'steak3.webp',
    'steak3.webp'
  ];
}
