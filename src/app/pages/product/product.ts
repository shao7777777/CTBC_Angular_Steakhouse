import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

type MenuCategory = 'main' | 'side' | 'drink' | 'dessert';

@Component({
  selector: 'app-product',
  imports: [CommonModule, RouterLink],
  standalone: true,
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  // 頁首圖片跟大標題
  pageBanner = 'product-banner.webp'
  bannerTitle = 'Products';
  bannerSub = '產品一覽';

  // 麵包屑導覽
  breadcrumb = [
    { label: '首頁', link: '/home' },
    { label: '產品一覽', link: '/product' }
  ];

  // 所有類別
  Categorys: { key: MenuCategory; label: string }[] = [
    { key: 'main', label: '主餐' },
    { key: 'side', label: '配菜' },
    { key: 'drink', label: '飲品' },
    { key: 'dessert', label: '甜點' }
  ];

  // 目前選擇的類別
  selectedCategory = 'main';

  // 菜單資料
  menu: Record<MenuCategory, { image: string; title: string; desc: string; price: number }[]> = {
    main: [
      {
        image: 'ribeye.webp',
        title: '美國Prime肋眼牛排',
        desc: '油花均勻、風味濃郁的經典部位，搭配香煎蒜片與特製醬汁。',
        price: 980
      },
      {
        image: 'wagyu.webp',
        title: '澳洲M9和牛紐約客',
        desc: '油脂豐富、入口即化的極致饗宴，採濕式熟成保留肉汁。',
        price: 1680
      },
      {
        image: 'tbone.webp',
        title: '熟成乾式T骨牛排',
        desc: '28天乾式熟成，結合菲力與紐約客雙重口感的經典之選。',
        price: 1480
      },
      {
        image: 'enderloin.webp',
        title: 'USDA Prime菲力牛排',
        desc: '最柔嫩的部位，油脂少、肉質細膩，適合喜歡清爽口感的你',
        price: 1280
      },
      {
        image: 'ibericoribeye.webp',
        title: '西班牙伊比利豬肋眼',
        desc: '擁有獨特堅果香氣與油花，嚼感飽滿。',
        price: 1380
      },
      {
        image: 'shortrib.webp',
        title: '美國熟成帶骨牛小排',
        desc: '28天濕式熟成，濃郁肉香、飽滿口感。',
        price: 1580
      },
    ],
    side: [
      {
        image: 'salad.webp',
        title: '田園沙拉',
        desc: '新鮮生菜與蜂蜜芥末醬完美搭配。',
        price: 180
      },
      {
        image: 'onion-soup.webp',
        title: '洋蔥濃湯',
        desc: '慢炒洋蔥與牛骨湯底濃郁香甜。',
        price: 150
      },
      {
        image: 'fries.webp',
        title: '香料脆薯',
        desc: '撒上迷迭香與松露鹽，酥脆可口。',
        price: 120
      },

    ],
    drink: [
      {
        image: 'redwine.webp',
        title: '紅酒搭配',
        desc: '主廚推薦紅酒，完美搭配牛排風味。',
        price: 500
      },
      {
        image: 'juice.webp',
        title: '鮮榨柳橙汁',
        desc: '每日現榨，無糖純天然。',
        price: 120
      },
      {
        image: 'coffee.webp',
        title: '義式濃縮咖啡',
        desc: '濃厚香氣，收尾最佳選擇。',
        price: 160
      },
    ],
    dessert: [
      {
        image: 'cake.webp',
        title: '巧克力熔岩蛋糕',
        desc: '外酥內流心，搭配香草冰淇淋。',
        price: 180
      },
      {
        image: 'pudding.webp',
        title: '手工布丁',
        desc: '焦糖香氣濃郁，滑順入口。',
        price: 130
      },
      {
        image: 'cheesecake.webp',
        title: '藍莓起司蛋糕',
        desc: '外濃郁奶香與酸甜藍莓完美平衡。',
        price: 160
      },

    ]
  };

  // 切換類別
  selectCategory(category: string) {
    this.selectedCategory = category;
  }
}
