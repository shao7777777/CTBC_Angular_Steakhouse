import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-story',
  imports: [CommonModule, RouterLink],
  standalone: true,
  templateUrl: './story.html',
  styleUrl: './story.css',
})
export class Story {
  // 頁首圖片跟大標題
  pageBanner = 'story-banner.webp'
  bannerTitle = 'About Our Story!';
  bannerSub = '關於我們的故事';

  // 麵包屑導覽
  breadcrumb = [
    { label: '首頁', link: '/home' },
    { label: '品牌故事', link: '/story' }
  ];

  // 主廚介紹
  chefIntro = [
    '主廚 Mark Davis 是土生土長的美國人，從年輕時就立志將西式料理推向極致...',
    '在紐約著名的米其林二星牛排館任職五年後，他決定創立「American Steakhouse」...',
    '他的團隊每日清晨即開始處理熟成肉品，每一道菜從切割到調味皆親自檢查...'
  ];

  // 食材
  beefItems = [
    {
      img: 'ribeye.webp',
      alt: '肋眼牛排',
      title: '美國Prime肋眼牛排',
      desc: '來自美國中西部的穀飼牛，擁有油花均勻的「雪花」分布，經濟實惠卻保有濃郁肉香與軟嫩口感。'
    },
    {
      img: 'wagyu.webp',
      alt: '紐約客牛排',
      title: '澳洲M9和牛紐約客',
      desc: '來自澳洲的高等級M9和牛，肉質柔嫩、油脂細膩，採用濕式熟成，保留肉汁與豐富風味。'
    },
    {
      img: 'tbone.webp',
      alt: '丁骨牛排',
      title: '熟成乾式T骨牛排',
      desc: '採用28天乾式熟成技術，集中風味、提升口感，結合菲力與紐約客部位，一次享受雙重滿足。'
    },
    {
      img: 'enderloin.webp',
      alt: '美國Prime菲力牛排',
      title: '美國Prime菲力牛排',
      desc: '最嫩的部位，脂肪含量低，肉質細緻，口感柔軟。適合重視健康又不想犧牲風味的客群。'
    },
    {
      img: 'ibericoribeye.webp',
      alt: '西班牙伊比利豬肋眼',
      title: '西班牙伊比利豬肋眼',
      desc: '雖非牛排，但油脂香氣媲美和牛，為菜單中的「驚喜」選項。特殊飼養法賦予肉品堅果香與醇厚口感。'
    },
    {
      img: 'shortrib.webp',
      alt: '美國熟成帶骨牛小排',
      title: '美國熟成帶骨牛小排',
      desc: '經過長時間熟成後風味濃郁，保留骨頭與筋膜的部位讓肉質更有層次，慢火烹調最能展現深度。'
    }
  ];
}
