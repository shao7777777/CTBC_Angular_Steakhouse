import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-navbar',
  imports: [CommonModule, RouterLink],
  standalone: true,
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  //
  // 控制手機版選單開關
  //
  menuOpen = false;
  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  constructor(private router: Router) {
    // 監聽路由變化事件
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      this.menuOpen = false; // 關閉選單
      window.scrollTo({ top: 0, behavior: 'smooth' }); // 滾動到頁面頂部
    });
  }


  // 視窗是否捲動
  isFixed = false;
  // top按鈕是否被按下
  isVisible = false;

  // 監聽視窗的捲動事件 & top按鈕事件
  @HostListener('window:scroll', [])
  onWindowScroll() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
    // 超過 50px 就固定在頂部
    if (scrollTop > 50) {
      this.isFixed = true;
    } else {
      this.isFixed = false;
    }
    // 超過 100px 顯示 Back to Top
    const yOffset = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
    this.isVisible = yOffset > 100; // 超過 100px 就顯示按鈕
    // 滾動到最上方
  }

  scrollToTop() {
    window.scrollTo({
      top: 0, //設定滾動的目標位置為頁面的頂部，0 表示從最上方開始
      behavior: 'smooth' // 平滑滾動效果
    });
    // 當捲到最上面時，延遲 500ms 把按鈕隱藏 (動畫時間是 0.5s)
    setTimeout(() => {
      this.isVisible = false;
    }, 500);
  }
}
