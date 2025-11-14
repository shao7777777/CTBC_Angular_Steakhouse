# 現代框架應用與架構：Angular 單頁應用程式 (SPA)

專案說明 (Project Description)
--
此專案是將純 RWD Steakhouse 網站重構為基於 **Angular 框架**的**單頁應用程式 (SPA)**。核心價值在於設計並實現 Angular Router，將**介面元件化**，以達到**高效率**、**高可維護性**的**企業級前端開發標準**。介面排版與基礎樣式利用 Bootstrap 框架的 Grid System 進行輔助。  

核心技術與設計理念
--
1. 技術棧 (Tech Stack)
 - 框架： Angular (v20.3.9)
 - 語言： TypeScript, HTML, CSS, JavaScript
 - 輔助框架： Bootstrap 5 (排版與基礎樣式), ngx-slick-carousel, animate.css, ngx-scrollreveal
 - 架構： Angular Router (實現無刷新導航), Components, Data Binding
 - 樣式： CSS

2. 架構與工程優勢 (Architecture & Engineering Advantages)
 - **單頁應用程式 (SPA)**： 利用 Angular Router 實現頁面間的無刷新導航，極大提升使用者體驗與效能。
 - **元件模組化**： 將 Header, Footer 等抽象化為獨立的 Angular Components，實現介面與邏輯分離。
 - **數據驅動 (Data-Driven)**： 使用 TypeScript 陣列物件集中管理 story 等頁面內容 (如 story.ts 文件所示)，實現內容與代碼的高度解耦。
 - **嚴謹性**： 採用 TypeScript 進行開發，藉由類型檢查增強代碼的可靠性與除錯效率。


本地端環境建置與執行 (Local Setup and Execution)
--
由於 GitHub Pages 無法直接執行 Angular 專案，請依照以下步驟在本地端建置環境並運行專案。

**步驟一：Angular 環境建置**
1. 安裝必要工具：
 - Node.js： 請至 https://nodejs.org/en 下載安裝。
 - VS Code： 請至 https://code.visualstudio.com/ 下載安裝。

2. VS Code 權限設定 (Windows PowerShell)：
 - 使用系統管理員身分開啟 「PowerShell ISE」。
 - 輸入指令並執行：
    ```bash
    Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
    ```
   
3. 安裝 Angular CLI (版本 20.3.9)：
 - 開啟 VS Code，透過工具列：檢視 > 終端 (Ctrl + `) 開啟終端機。
 - 執行指令安裝指定版本：
   ```bash
    npm install -g @angular/cli@20.3.9  
    ```

4. 建立專案基礎架構：
 - 在 VS Code 終端機中，執行指令新增專案（請使用本專案名稱）：
   ```bash
    ng new CTBC_Angular_Steakhouse 
    ```

**步驟二：還原專案檔案與安裝套件**

1. 安裝專案套件：
 - 進入新建立的 CTBC_Angular_Steakhouse 資料夾。
 - 執行以下指令，安裝本專案使用的所有必要框架與套件：
   ```bash
    # 基礎架構與 icon
    npm install bootstrap
    npm i bootstrap-icons
        
    # 輪播套件
    npm install ngx-slick-carousel slick-carousel
        
    # 動畫套件
    npm install animate.css --save
    npm install ngx-scrollreveal scrollreveal --save
    ```
   
2. 取代專案檔案：
 - 請從 GitHub 下載本專案的 **public 資料夾**、**src 資料夾**、以及 **angular.json** 檔案。
 - 將這些下載的檔案移至本地端的 CTBC_Angular_Steakhouse 專案資料夾中，**取代**原本的檔案。

3. 執行專案 (Development Server)：
 - **確保終端機位於 CTBC_Angular_Steakhouse 資料夾下**。
 - 執行下列指令啟動本地端開發伺服器：
   ```bash
    ng serve
    ```
 - 成功後，開啟瀏覽器並導航至： http://localhost:4200/ 。應用程式將在您修改任何原始碼時自動重新載入。

---

開發指令參考 (Angular CLI)
===
This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.3.9.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
