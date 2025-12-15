// --- 全域設定：覆寫 window.alert 為液態玻璃視窗 ---
window.originalAlert = window.alert; // 備份原始的 alert 函式，以防萬一需要使用
window.alert = function(message) { // 覆寫 window.alert，將其替換為自定義函式
    const alertBox = document.getElementById('custom-alert'); // 取得自定義警告視窗的容器元素
    const msgBox = document.getElementById('custom-alert-msg'); // 取得顯示訊息文字的元素
    if (alertBox && msgBox) { // 檢查這兩個元素是否存在
        msgBox.innerText = message; // 設定訊息內容到訊息框中
        alertBox.classList.add('active'); // 為警告視窗添加 'active' 類別，使其顯示出來
    } else { // 如果找不到自定義元素
        console.warn('Custom alert box not found, using default.'); // 在控制台發出警告
        window.originalAlert(message); // 使用原始的 alert 彈出視窗
    }
}; // 結束 alert 覆寫函式

function closeCustomAlert() { // 定義關閉自定義警告視窗的函式
    document.getElementById('custom-alert').classList.remove('active'); // 移除 'active' 類別，隱藏視窗
} // 結束 closeCustomAlert 函式

// 題庫 1: 觀念選擇題 (20題)
const questionsChoice = [
    {
        question: "在 p5.js 中，哪一個函式只會在程式開始時執行一次？",
        options: ["draw()", "setup()", "loop()", "init()"], // 選項陣列
        answer: 1 // 正確答案的索引值 (對應 options[1] 即 setup())
    },
    {
        question: "哪一個函式預設會不斷重複執行，用於繪製動畫？",
        options: ["setup()", "draw()", "repeat()", "animate()"],
        answer: 1
    },
    {
        question: "若要建立一個 800x600 的畫布，應該使用什麼指令？",
        options: ["createCanvas(800, 600)", "size(800, 600)", "new Canvas(800, 600)", "window(800, 600)"],
        answer: 0
    },
    {
        question: "background(0) 會將背景設定為什麽顏色？",
        options: ["白色", "紅色", "黑色", "透明"],
        answer: 2
    },
    {
        question: "要繪製一個圓形，應該使用哪個函式？",
        options: ["rect()", "circle()", "line()", "triangle()"],
        answer: 1
    },
    {
        question: "fill(255, 0, 0) 代表什麼顏色？",
        options: ["綠色", "藍色", "紅色", "黃色"],
        answer: 2
    },
    {
        question: "哪一個變數代表滑鼠目前的 X 座標？",
        options: ["x", "mouseX", "cursorX", "positionX"],
        answer: 1
    },
    {
        question: "若要取消圖形的邊框，應使用哪個指令？",
        options: ["noFill()", "noStroke()", "border(0)", "stroke(0)"],
        answer: 1
    },
    {
        question: "width 和 height 變數代表什麼？",
        options: ["螢幕的寬高", "畫布(Canvas)的寬高", "瀏覽器視窗的寬高", "圖形的寬高"],
        answer: 1
    },
    {
        question: "map(value, 0, 10, 0, 100) 的作用是什麼？",
        options: ["畫地圖", "將數值從一個範圍映射到另一個範圍", "隨機產生數值", "計算距離"],
        answer: 1
    },
    {
        question: "random(10, 20) 會回傳什麼？",
        options: ["10 到 20 之間的隨機浮點數", "10 或 20", "固定為 15", "10 到 20 之間的整數陣列"],
        answer: 0
    },
    {
        question: "rect(100, 100, 50, 50) 的前兩個參數代表什麼？",
        options: ["寬度與高度", "左上角的 X 與 Y 座標", "右下角的 X 與 Y 座標", "顏色的 RGB 值"],
        answer: 1
    },
    {
        question: "當滑鼠被按下時，會自動觸發哪個函式？",
        options: ["mouseIsPressed", "mousePressed()", "click()", "onMouseDown()"],
        answer: 1
    },
    {
        question: "translate(x, y) 的功能是什麼？",
        options: ["旋轉畫布", "縮放畫布", "移動座標系統的原點", "改變背景顏色"],
        answer: 2
    },
    {
        question: "若要保存當前的繪圖樣式設定（如 fill, stroke），應使用什麼？",
        options: ["save()", "push()", "hold()", "keep()"],
        answer: 1
    },
    {
        question: "對應 push()，用來恢復設定的函式是？",
        options: ["pop()", "load()", "restore()", "pull()"],
        answer: 0
    },
    {
        question: "text('Hello', 50, 50) 的作用是？",
        options: ["在 Console 印出 Hello", "在畫布座標 (50,50) 顯示文字 Hello", "建立一個文字輸入框", "設定字體大小"],
        answer: 1
    },
    {
        question: "frameRate() 通常用來設定什麼？",
        options: ["畫布解析度", "每秒執行的幀數 (FPS)", "動畫的總時間", "背景更新率"],
        answer: 1
    },
    {
        question: "dist(x1, y1, x2, y2) 用於計算什麼？",
        options: ["兩點之間的距離", "兩點的中點", "矩形的面積", "圓的周長"],
        answer: 0
    },
    {
        question: "rotate() 函式預設使用的角度單位是？",
        options: ["度 (Degrees)", "弧度 (Radians)", "百分比", "圈數"],
        answer: 1
    }
];

// 題庫 2: 是非判斷題 (20題)
const questionsTF = [
    { question: "setup() 函式預設會每秒執行 60 次。", answer: 1 }, // 0:True, 1:False
    { question: "p5.js 的座標系統原點 (0, 0) 位於畫布的「左上角」。", answer: 0 },
    { question: "background(0) 代表將背景設定為白色。", answer: 1 },
    { question: "fill() 函式是用來設定圖形內部填滿顏色的。", answer: 0 },
    { question: "mouseX 變數儲存了滑鼠目前的垂直 (Y) 座標。", answer: 1 },
    { question: "createCanvas(w, h) 用於建立畫布，w 代表寬度。", answer: 0 },
    { question: "// 符號後面的文字是註解，程式執行時會忽略它。", answer: 0 },
    { question: "random(10) 函式可能會回傳數值 12。", answer: 1 },
    { question: "circle(x, y, r) 的第三個參數 r 代表圓的半徑 (Radius)。", answer: 1 },
    { question: "noLoop() 函式可以用來停止 draw() 的重複執行。", answer: 0 },
    { question: "rectMode(CORNER) 預設會讓矩形的 x, y 座標變成矩形的中心點。", answer: 1 },
    { question: "strokeWeight() 是用來設定線條顏色的。", answer: 1 },
    { question: "ellipse(x, y, w, h) 的前兩個參數是橢圓的中心座標。", answer: 0 },
    { question: "console.log() 會在畫布(Canvas)上顯示文字。", answer: 1 },
    { question: "frameCount 變數儲存了程式執行至今的總幀數。", answer: 0 },
    { question: "key 變數是用來判斷滑鼠是否被按下的。", answer: 1 },
    { question: "mouseButton 變數可以用來判斷是左鍵、右鍵還是中鍵被按下。", answer: 0 },
    { question: "pop() 函式必須與 push() 函式成對使用。", answer: 0 },
    { question: "radians(180) 的結果等於 PI。", answer: 0 },
    { question: "sq(5) 的運算結果是 10。", answer: 1 }
];

// 題庫 3: 程式填空題 (20題)
const questionsFill = [
    { question: "function setup() { ______(400, 400); } // 建立畫布", answer: "createCanvas" }, // 題目與答案
    { question: "function draw() { ______(220); } // 設定背景顏色", answer: "background" }, // 題目與答案
    { question: "______(255, 0, 0); // 設定填滿顏色為紅色", answer: "fill" }, // 題目與答案
    { question: "______(100, 100, 50, 50); // 繪製矩形", answer: "rect" }, // 題目與答案
    { question: "______(200, 200, 50); // 繪製圓形", answer: "circle" }, // 題目與答案
    { question: "console.______('Hello'); // 在控制台印出訊息", answer: "log" }, // 題目與答案
    { question: "let x = ______(0, 100); // 產生 0 到 100 的隨機數", answer: "random" }, // 題目與答案
    { question: "______(CENTER); // 設定矩形繪製模式為中心", answer: "rectMode" }, // 題目與答案
    { question: "______(); // 取消繪製邊框", answer: "noStroke" }, // 題目與答案
    { question: "function ______() { } // 當滑鼠按下時觸發的事件函式", answer: "mousePressed" }, // 題目與答案
    { question: "______(5); // 設定線條粗細為 5", answer: "strokeWeight" }, // 題目與答案
    { question: "______(x1, y1, x2, y2, x3, y3); // 繪製三角形", answer: "triangle" }, // 題目與答案
    { question: "______(x, y, w, h); // 繪製橢圓", answer: "ellipse" }, // 題目與答案
    { question: "______(x1, y1, x2, y2); // 繪製線條", answer: "line" }, // 題目與答案
    { question: "______(32); // 設定文字大小", answer: "textSize" }, // 題目與答案
    { question: "______(0, 0, 255); // 設定邊框顏色為藍色", answer: "stroke" }, // 題目與答案
    { question: "______(); // 停止 draw() 函式的重複執行", answer: "noLoop" }, // 題目與答案
    { question: "let d = ______(x1, y1, x2, y2); // 計算兩點距離", answer: "dist" }, // 題目與答案
    { question: "let val = ______(value, 0, 10, 0, 100); // 數值映射", answer: "map" }, // 題目與答案
    { question: "______(x, y); // 繪製一個點", answer: "point" } // 題目與答案
];

let questions = []; // 用來儲存當前模式的題目陣列

let currentQuestionIndex = 0; // 記錄目前作答到第幾題 (從 0 開始)
let score = 0; // 記錄目前答對的題數
let currentMode = 'choice'; // 記錄目前的測驗模式 (預設為選擇題 choice, 還有 tf, fill)
let studentName = ""; // 儲存學生姓名
let studentID = ""; // 儲存學生學號
let studentDept = ""; // 儲存學生系級
let currentCourseIndex = 0; // 記錄目前課程進行到第幾頁
let isScoreSubmitted = false; // 追蹤成績是否已繳交 (true 代表已繳交)
let scoreHistory = []; // 儲存成績紀錄的陣列
let pendingMode = null; // 用來暫存使用者選擇的模式 (在確認警告前)
let isVideoWatched = false; // 記錄是否已完整觀看過影片

// 初始化 DOM 元素
const startScreen = document.getElementById('start-screen'); // 取得開始畫面元素
const selectionScreen = document.getElementById('selection-screen'); // 取得模式選擇畫面元素
const quizContent = document.getElementById('quiz-content'); // 取得測驗內容畫面元素
const resultContent = document.getElementById('result-content'); // 取得結果畫面元素
const courseScreen = document.getElementById('course-screen'); // 取得課程教學畫面元素

const questionEl = document.getElementById('question'); // 取得題目文字顯示元素
const optionsEl = document.getElementById('options'); // 取得選項按鈕容器元素
const nextBtn = document.getElementById('next-btn'); // 取得下一題按鈕元素
const progressFill = document.getElementById('progress'); // 取得進度條填充元素
const currentQNumEl = document.getElementById('current-q-num'); // 取得當前題號顯示元素
const currentScoreEl = document.getElementById('current-score'); // 取得當前分數顯示元素

const finalScoreEl = document.getElementById('final-score'); // 取得最終分數顯示元素
const finalFeedbackEl = document.getElementById('final-feedback'); // 取得最終評語顯示元素

// 輸入欄位元素
const studentNameEl = document.getElementById('student-name'); // 取得姓名輸入框
const studentIdEl = document.getElementById('student-id'); // 取得學號輸入框
const studentDeptEl = document.getElementById('student-dept'); // 取得系級輸入框

// 課程相關元素
const courseTitleEl = document.getElementById('course-title'); // 取得課程標題元素
const courseContentEl = document.getElementById('course-content'); // 取得課程內容元素
const courseCodeEl = document.getElementById('course-code'); // 取得課程程式碼範例元素
const courseProgressEl = document.getElementById('course-progress'); // 取得課程進度顯示元素

// Modal 相關元素與邏輯
const modal = document.getElementById('info-modal'); // 取得資訊彈窗元素
const modalTitle = document.getElementById('modal-title'); // 取得彈窗標題元素
const modalBody = document.getElementById('modal-body'); // 取得彈窗內容元素

const infoContent = {
    concept: {
        title: "💡 設計理念與功能說明",
        body: `本測驗系統以「引導式學習」、「沉浸式美學」與「嚴謹評量機制」為核心設計理念。我們不僅重視學習體驗，更致力於建立公平且完整的學習歷程紀錄。

        ✨ 核心設計理念：
        1. 引導式學習路徑 (Guided Learning Path)：
           使用者必須依序完成「互動式課程教學」與「影音導讀」，才能解鎖測驗模式。此設計旨在建立扎實的知識體系，確保使用者在挑戰前已充分理解核心觀念。

        2. 液態玻璃美學 (Liquid Glassmorphism)：
           全站採用高通透度的磨砂玻璃質感，搭配流動的漸層背景與 Q 彈的動畫效果 (Bouncy Animation)，營造出充滿未來感與藝術性的學習氛圍，降低傳統測驗的焦慮感。

        3. 嚴謹防作弊機制 (Anti-Cheat Mechanism)：
           為了確保測驗公平性，系統設有「防跳出偵測」與「強制繳交機制」。測驗期間若嘗試重新整理或離開頁面，系統將自動以 0 分計算並上傳紀錄，杜絕投機行為。
        
        🚀 重點功能介紹： 
           • 多元挑戰模式： 
             🤔 觀念選擇題：經典四選一，穩固基礎概念。 
             ⭕❌ 是非判斷題：快速反應測試，釐清觀念盲點。 
             ⌨️ 程式填空題：模擬實戰情境，強化語法精準度。 
           
           • 智慧隨機演算：
             內建 Fisher-Yates 洗牌演算法，確保題目順序、選項排列皆為隨機生成，確保測驗公平性。 
           
           • 完整成績紀錄：
             📊 個人成績歷史：隨時可透過選單查看過往的測驗分數與答題狀況 (本地紀錄)。
             ☁️ 雲端即時同步：成績繳交後自動上傳至 Google Sheets，實現無伺服器的高效學習管理。`
    },
    instruction: {
        title: "📖 操作說明",
        body: `歡迎體驗 p5.js 互動測驗系統，本系統設有嚴格的防作弊機制，請務必詳閱以下步驟以確保成績有效：

        1️⃣ 建立個人檔案 
        於首頁輸入您的「系級」、「姓名」與「學號」。所有欄位皆為必填，完成後點擊「進入課程教學」。

        2️⃣ 完成引導式課程 
        依序瀏覽 8 頁教學單元，建立基礎觀念。完成後點擊「完成課程，開始觀看講解影片」。

        3️⃣ 觀看講解影片
        系統將自動播放課程補充影片。請務必完整觀看，結束後點擊出現的「完成課程」按鈕，方可進入模式選擇。

        4️⃣ 選擇模式與閱讀規則 
        點選「觀念選擇題」、「是非判斷題」或「程式填空題」。系統將跳出「測驗規則提醒」，請詳細閱讀並勾選同意（測驗中禁止跳轉畫面），始可開始作答。

        5️⃣ 進行測驗 (⚠️ 重要)
        測驗期間請勿重新整理網頁、關閉分頁或切換至其他頁面。系統偵測到異常跳離將自動以 0 分計算並上傳紀錄！

        6️⃣ 成績結算與繳交 
        作答完成後，請務必點擊「繳交成績 (Submit)」按鈕。
        注意：未繳交成績前，系統將鎖定導覽功能，無法回到首頁或切換模式。

        7️⃣ 查看成績紀錄
        繳交成功後，您可隨時點擊左上角選單中的「成績紀錄」查看您的學習歷程。`
    },
    about: {
        title: "ℹ️ 網站說明",
        body: `本網站為「數位教材製作」課程之期末專題報告成果，整合了前端互動技術與後端資料串接，打造現代化的程式教育評量平台。

        👨‍💻 製作團隊
           陳佳堉：UI/UX 介面設計、課程內容規劃、防作弊機制實作。
           鄭宇哲：影音教材製作、資料串接 (Google Apps Script)。

        🛠️ 技術架構
           Frontend: HTML , CSS , JavaScript。
           Backend: Google Apps Script。`
    }
};

// 課程資料庫
const courseData = [
    {
        title: "1. 程式核心結構：setup 與 draw",
        content: "p5.js 的運作基於兩個核心函式，理解它們的生命週期是關鍵：\n\n• setup()：這是「準備階段」，只會在程式開始時執行「一次」。通常用來設定畫布大小 (createCanvas) 或初始化變數。\n\n• draw()：這是「繪圖階段」，預設會不斷重複執行（每秒約 60 次）。透過不斷覆蓋畫面，我們可以創造出動畫的效果。",
        code: "function setup() { // 設定函式：程式開始時執行一次\n  createCanvas(400, 400); // 建立一個 400x400 的畫布\n} // 結束 setup 函式\n\nfunction draw() { // 繪圖函式：每秒重複執行約 60 次\n  background(220); // 設定背景顏色為灰色 (清除上一幀畫面)\n  circle(mouseX, mouseY, 20); // 在滑鼠位置畫一個圓形\n} // 結束 draw 函式"
    },
    {
        title: "2. 座標系統與畫布",
        content: "• createCanvas(w, h)：建立寬 w、高 h 的畫布。\n\n• 座標系統：p5.js 的原點 (0, 0) 位於畫布的「左上角」。\n  - X 軸向右增加。\n  - Y 軸向下增加。\n\n• background(color)：設定背景顏色。若放在 draw() 開頭，可以清除上一幀的殘影；若放在 setup()，則會有塗鴉軌跡的效果。",
        code: "function setup() { // 設定函式\n  createCanvas(800, 600); // 建立寬 800 高 600 的畫布\n} // 結束 setup\n\nfunction draw() { // 繪圖函式\n  background(0); // 背景設為黑色 (0 代表黑)\n  // 畫布左上角座標為 (0, 0)\n  // 右下角座標為 (800, 600)\n} // 結束 draw"
    },
    {
        title: "3. 基本圖形繪製",
        content: "掌握形狀是繪圖的基礎：\n\n• circle(x, y, d)：在 (x, y) 畫一個直徑 d 的圓。\n• rect(x, y, w, h)：在 (x, y) 畫寬 w 高 h 的矩形（預設以左上角定位）。\n• line(x1, y1, x2, y2)：畫一條線。\n• triangle(x1, y1, x2, y2, x3, y3)：畫三角形（三個頂點）。",
        code: "circle(200, 200, 50); // 在 (200, 200) 畫直徑 50 的圓\nrect(100, 100, 50, 50); // 在 (100, 100) 畫寬高皆 50 的矩形\nline(0, 0, 400, 400); // 畫一條線從左上角 (0,0) 到右下角 (400,400)\ntriangle(200, 50, 150, 150, 250, 150); // 畫三角形，連接三個頂點座標"
    },
    {
        title: "4. 豐富的色彩與樣式",
        content: "p5.js 使用 RGB 色彩模式 (紅, 綠, 藍)，數值範圍 0-255。\n\n• fill(r, g, b)：設定圖形「內部」的顏色。\n• stroke(r, g, b)：設定圖形「邊框」的顏色。\n• strokeWeight(n)：設定邊框粗細。\n• noFill() / noStroke()：取消填滿或邊框（透明）。\n\n注意：樣式設定會影響之後繪製的所有圖形，直到被改變為止。",
        code: "fill(255, 204, 0); // 設定填充顏色為黃色 (RGB)\nstroke(0, 0, 255); // 設定邊框顏色為藍色\nstrokeWeight(5);   // 設定邊框粗細為 5 像素\ncircle(100, 100, 50); // 畫圓 (套用上面的黃色填充與藍色邊框)\n\nnoFill(); // 設定接下來的圖形不填充顏色 (透明)\nrect(200, 200, 50, 50); // 畫矩形 (只有藍色邊框，中間透明)\n\nnoStroke(); // 設定接下來的圖形沒有邊框\nfill(255, 0, 0); // 設定填充顏色為紅色\nrect(300, 200, 50, 50); // 畫矩形 (只有紅色填充，沒有邊框)"
    },
    {
        title: "5. 讓程式動起來：系統變數",
        content: "利用系統變數可以創造互動性：\n\n• mouseX, mouseY：滑鼠游標當前的 X, Y 座標。\n• width, height：畫布的總寬度與總高度。\n• frameCount：程式執行至今繪製的總幀數（可用於計時或週期性動畫）。\n• mouseIsPressed：偵測滑鼠是否被按下 (true/false)。",
        code: "function draw() { // 繪圖函式 (不斷重複執行)\n  circle(width / 2, height / 2, 50); // 在畫布正中央畫一個圓\n\n  let c = frameCount % 255; // 宣告變數 c，數值隨時間循環變化\n  \n  if (mouseIsPressed) { // 如果 (if) 滑鼠被按下...\n    fill(255, 0, 0); // 則執行：設定顏色為紅色\n  } else { // 否則 (else)...\n    fill(c, 100, 200); // 則執行：設定顏色隨時間改變\n  } // 結束條件判斷\n  \n  rect(mouseX, mouseY, 50, 50); // 在滑鼠目前位置畫一個矩形\n} // 結束 draw 函式"
    },
    {
        title: "6. 數學運算：隨機與映射",
        content: "數學能讓圖形更有趣：\n\n• random(min, max)：產生範圍內的隨機數，讓畫面充滿變化。\n• map(val, in1, in2, out1, out2)：將數值從一個範圍等比例縮放到另一個範圍（例如將滑鼠位置對應到顏色變化）。\n• dist(x1, y1, x2, y2)：計算兩點距離（常用於碰撞偵測）。",
        code: "let r = random(0, 255); // 宣告變數 r 為 0 到 255 間的隨機數\n\n// map 用來將數值從一個範圍轉換到另一個範圍\n// 這裡將滑鼠 X 座標 (0 到 畫布寬度) 對應到 (0 到 255)\nlet g = map(mouseX, 0, width, 0, 255); // 計算綠色值 g\n\nfill(r, g, 0); // 設定填充顏色 (紅隨機, 綠隨滑鼠變, 藍0)\n\n// dist 用來計算兩點距離\n// 這裡計算滑鼠位置與畫布中心的距離\nlet d = dist(mouseX, mouseY, width/2, height/2); \n\ncircle(width/2, height/2, d); // 畫圓，距離越遠圓越大"
    },
    {
        title: "7. 進階操作：座標變換",
        content: "移動畫布比移動圖形更強大：\n\n• translate(x, y)：移動座標原點到 (x, y)。\n• rotate(angle)：旋轉座標系（預設單位是弧度，可用 radians(度數) 轉換）。\n• push() / pop()：保存與恢復繪圖狀態。這非常重要！用來隔離變換效果，避免影響到其他圖形。",
        code: "push(); // 保存當前的繪圖狀態 (座標原點、樣式等)\n\ntranslate(width/2, height/2); // 將座標原點移動到畫布中心\n\nrotate(radians(45)); // 將座標系順時針旋轉 45 度\n\nrect(0, 0, 50, 50); // 在新原點 (畫布中心) 畫矩形\n\npop(); // 恢復之前保存的狀態 (原點回到左上角)"
    },
    {
        title: "8. 文字顯示與除錯",
        content: "• text('文字', x, y)：在畫布上顯示文字。\n• textSize(size)：設定文字大小。\n• console.log(data)：在瀏覽器的開發者工具 (F12) 控制台印出數值，這是除錯 (Debug) 最重要的工具。\n• frameRate(fps)：設定或取得目前的每秒幀數。",
        code: "textSize(32); // 設定文字大小為 32\nfill(0); // 設定文字顏色為黑色\n\n// frameRate() 取得目前每秒幀數，Math.floor 取整數\ntext('FPS: ' + Math.floor(frameRate()), 10, 50); // 在 (10, 50) 顯示 FPS\n\n// console.log 會將資訊印在瀏覽器的控制台 (F12)\nconsole.log('X:', mouseX, 'Y:', mouseY); // 印出滑鼠座標供除錯"
    }
];

function openModal(type) { // 開啟資訊彈窗的函式，type 為內容類型 (concept, instruction, about)
    modalTitle.textContent = infoContent[type].title; // 設定彈窗標題
    modalBody.innerHTML = infoContent[type].body.replace(/\n/g, '<br>'); // 設定彈窗內容，並將換行符號轉換為 HTML 的 <br>
    modal.style.display = "block"; // 顯示彈窗
} // 結束 openModal 函式

function closeModal() { // 關閉資訊彈窗的函式
    modal.style.display = "none"; // 隱藏彈窗
} // 結束 closeModal 函式

// 點擊視窗外部關閉 Modal
window.onclick = function(event) { // 當使用者點擊視窗任何地方時觸發
    // 支援關閉資訊視窗
    if (event.target == modal) { // 如果點擊的目標是資訊彈窗的背景 (遮罩)
        closeModal(); // 關閉資訊彈窗
    }
    // 支援關閉成績紀錄視窗
    if (event.target == document.getElementById('score-history-modal')) { // 如果點擊的是成績紀錄彈窗的背景
        closeScoreHistory(); // 關閉成績紀錄彈窗
    }
} // 結束 window.onclick

// 隨機洗牌演算法 (Fisher-Yates Shuffle)
function shuffleArray(array) { // 定義陣列洗牌函式
    for (let i = array.length - 1; i > 0; i--) { // 從陣列最後一個元素開始往前遍歷
        const j = Math.floor(Math.random() * (i + 1)); // 產生一個 0 到 i 的隨機索引
        [array[i], array[j]] = [array[j], array[i]]; // 交換元素位置
    }
} // 結束 shuffleArray 函式

// 初始化並隨機化題目 (根據模式)
function initQuiz() { // 初始化測驗題目的函式
    if (currentMode === 'choice') { // 如果是選擇題模式
        // --- 選擇題邏輯 (保持原本的平衡演算法) ---
        let quizData = JSON.parse(JSON.stringify(questionsChoice)); // 深拷貝題目陣列，避免修改到原資料
        shuffleArray(quizData); // 將題目順序打亂
        
        let targetAnswers = []; // 準備用來分配正確答案位置的陣列
        for (let i = 0; i < 4; i++) { // 4 個選項位置 (0, 1, 2, 3)
            for (let j = 0; j < 5; j++) { // 每個位置重複 5 次 (共 20 題)
                targetAnswers.push(i); // 將位置索引加入陣列
            }
        }
        
        shuffleArray(targetAnswers); // 打亂正確答案的位置分配
        
        questions = quizData.map((q, index) => { // 重新組裝每一題
            const correctOption = q.options[q.answer]; // 取得該題的正確選項文字
            const wrongOptions = q.options.filter((_, i) => i !== q.answer); // 取得該題的錯誤選項文字
            shuffleArray(wrongOptions); // 打亂錯誤選項的順序
            
            const newAnswerIndex = targetAnswers[index]; // 取得這題分配到的正確答案位置
            const newOptions = []; // 準備新的選項陣列
            let wrongIdx = 0; // 錯誤選項的計數器
            for (let i = 0; i < 4; i++) { // 建立 4 個選項
                if (i === newAnswerIndex) { // 如果是正確答案的位置
                    newOptions.push(correctOption); // 放入正確選項
                } else { // 如果是錯誤答案的位置
                    newOptions.push(wrongOptions[wrongIdx++]); // 放入一個錯誤選項
                }
            }
            return { question: q.question, options: newOptions, answer: newAnswerIndex }; // 回傳重組後的題目物件
        });

    } else if (currentMode === 'tf') { // 如果是是非題模式
        // --- 是非題邏輯 ---
        // 1. 隨機打亂題目
        let quizData = JSON.parse(JSON.stringify(questionsTF)); // 深拷貝題目
        shuffleArray(quizData); // 打亂順序
        
        // 2. 固定選項 (正確在上，錯誤在下)
        const stdOptions = ["⭕ 正確 (True)", "❌ 錯誤 (False)"]; // 定義固定選項

        // 3. 重新組裝題目與選項
        questions = quizData.map((q) => { // 遍歷每一題
            return { 
                question: q.question, // 題目文字
                options: stdOptions, // 固定選項
                answer: q.answer // 正確答案索引 (0=True, 1=False)
            };
        });

    } else if (currentMode === 'fill') { // 如果是填空題模式
        // --- 填空題邏輯 ---
        let quizData = JSON.parse(JSON.stringify(questionsFill)); // 深拷貝題目
        shuffleArray(quizData); // 打亂順序
        questions = quizData; // 直接使用打亂後的題目
    }
} // 結束 initQuiz 函式

function startCourse() { // 開始課程的函式
    // 取得輸入值
    studentName = studentNameEl.value.trim(); // 取得姓名並去除前後空白
    studentID = studentIdEl.value.trim(); // 取得學號並去除前後空白
    studentDept = studentDeptEl.value.trim(); // 取得系級並去除前後空白

    // 驗證必填
    if (studentName === "" || studentID === "" || studentDept === "") { // 如果有任何欄位為空
        alert("請輸入系級、姓名與學號\n才能開始課程及測驗喔！"); // 顯示警告
        return; // 中斷執行
    }

    // 切換到課程畫面
    startScreen.classList.remove('active'); // 隱藏開始畫面
    courseScreen.classList.add('active'); // 顯示課程畫面
    
    // 初始化課程
    currentCourseIndex = 0; // 重置課程索引為 0 (第一頁)
    renderCourseSlide(); // 渲染第一頁課程內容
} // 結束 startCourse 函式

function renderCourseSlide() { // 渲染課程投影片的函式
    const data = courseData[currentCourseIndex]; // 取得當前頁面的課程資料
    courseTitleEl.textContent = data.title; // 設定標題
    courseContentEl.innerText = data.content; // 設定內容文字 (使用 innerText 保留換行格式)
    courseCodeEl.textContent = data.code; // 設定程式碼範例
    courseProgressEl.textContent = currentCourseIndex + 1; // 更新頁碼顯示

    // 控制按鈕顯示
    const prevBtn = document.getElementById('prev-course-btn'); // 取得上一頁按鈕
    const nextBtn = document.getElementById('next-course-btn'); // 取得下一頁按鈕

    prevBtn.style.visibility = currentCourseIndex === 0 ? 'hidden' : 'visible'; // 如果是第一頁則隱藏上一頁按鈕
    
    if (currentCourseIndex === courseData.length - 1) { // 如果是最後一頁
        nextBtn.textContent = "完成課程，開始觀看講解影片🚀"; // 更改按鈕文字
    } else { // 如果不是最後一頁
        nextBtn.textContent = "下一頁 ➔"; // 顯示下一頁
    }
} // 結束 renderCourseSlide 函式

function nextCourseSlide() { // 下一頁課程的函式
    if (currentCourseIndex < courseData.length - 1) { // 如果還沒到最後一頁
        currentCourseIndex++; // 索引加 1
        renderCourseSlide(); // 渲染新頁面
    } else { // 如果已經是最後一頁
        // 課程結束，顯示補充影片
        courseScreen.classList.remove('active');
        document.getElementById('video-screen').classList.add('active');
    }
} // 結束 nextCourseSlide 函式

function prevCourseSlide() { // 上一頁課程的函式
    if (currentCourseIndex > 0) { // 如果不是第一頁
        currentCourseIndex--; // 索引減 1
        renderCourseSlide(); // 渲染新頁面
    }
} // 結束 prevCourseSlide 函式

// 新增：從影片畫面回到課程最後一頁
function prevFromVideo() {
    if (player && typeof player.pauseVideo === 'function') player.pauseVideo(); // 離開時暫停影片
    document.getElementById('video-screen').classList.remove('active');
    courseScreen.classList.add('active');
}

function showSelection() { // 顯示模式選擇畫面的函式
    courseScreen.classList.remove('active'); // 隱藏課程畫面
    selectionScreen.classList.add('active'); // 顯示模式選擇畫面
    document.getElementById('video-screen').classList.remove('active'); // 也隱藏影片畫面
} // 結束 showSelection 函式

// 修改：選擇模式時不直接開始，而是跳出警告視窗
function selectMode(mode) { // 選擇測驗模式的函式
    pendingMode = mode; // 將選擇的模式暫存起來
    
    // 顯示警告視窗
    const modal = document.getElementById('quiz-warning-modal'); // 取得警告視窗元素
    const checkbox = document.getElementById('warning-checkbox'); // 取得確認勾選框
    const confirmBtn = document.getElementById('warning-confirm-btn'); // 取得開始測驗按鈕
    
    // 重置狀態
    checkbox.checked = false; // 取消勾選
    confirmBtn.disabled = true; // 禁用按鈕
    modal.style.display = 'block'; // 顯示警告視窗
} // 結束 selectMode 函式

// 新增：勾選框狀態改變時觸發
function toggleWarningConfirm() { // 切換確認按鈕狀態的函式
    const checkbox = document.getElementById('warning-checkbox'); // 取得勾選框
    const confirmBtn = document.getElementById('warning-confirm-btn'); // 取得按鈕
    confirmBtn.disabled = !checkbox.checked; // 如果未勾選則禁用按鈕，已勾選則啟用
} // 結束 toggleWarningConfirm 函式

// 新增：取消開始測驗
function cancelStartQuiz() { // 取消測驗的函式
    document.getElementById('quiz-warning-modal').style.display = 'none'; // 隱藏警告視窗
    pendingMode = null; // 清除暫存的模式
} // 結束 cancelStartQuiz 函式

// 新增：確認開始測驗 (原本 selectMode 的邏輯移到這裡)
function confirmStartQuiz() { // 確認開始測驗的函式
    document.getElementById('quiz-warning-modal').style.display = 'none'; // 隱藏警告視窗
    
    currentMode = pendingMode; // 設定當前模式為暫存的模式
    selectionScreen.classList.remove('active'); // 隱藏選擇畫面
    quizContent.classList.add('active'); // 顯示測驗畫面
    
    // 初始化
    currentQuestionIndex = 0; // 重置題號
    isScoreSubmitted = false; // 重置繳交狀態為未繳交
    score = 0; // 重置分數
    initQuiz(); // 初始化題目
    loadQuestion(); // 載入第一題
} // 結束 confirmStartQuiz 函式

function loadQuestion() { // 載入題目的函式
    // 重置狀態
    nextBtn.style.display = 'none'; // 隱藏下一題按鈕
    optionsEl.innerHTML = ''; // 清空選項區域
    
    const currentQ = questions[currentQuestionIndex]; // 取得當前題目物件
    
    // 更新題目文字
    questionEl.textContent = currentQ.question; // 顯示題目
    
    // 更新題號與分數顯示
    currentQNumEl.textContent = currentQuestionIndex + 1; // 顯示目前是第幾題
    currentScoreEl.textContent = Math.round((score / questions.length) * 100); // 顯示目前得分 (百分比)

    // 更新進度條
    const progress = ((currentQuestionIndex) / questions.length) * 100; // 計算進度百分比
    progressFill.style.width = `${progress}%`; // 設定進度條寬度

    // 根據模式生成不同的作答介面
    if (currentMode === 'choice') { // 如果是選擇題
        // 選擇題：生成 4 個按鈕
        currentQ.options.forEach((opt, index) => { // 遍歷選項
            const btn = document.createElement('button'); // 建立按鈕元素
            btn.className = 'option-btn'; // 設定樣式類別
            btn.textContent = opt; // 設定按鈕文字
            btn.onclick = () => checkAnswer(index, btn); // 設定點擊事件
            optionsEl.appendChild(btn); // 將按鈕加入畫面
        });
    } else if (currentMode === 'tf') { // 如果是是非題
        // 是非題：生成按鈕 (現在選項順序是隨機的)
        currentQ.options.forEach((opt, index) => { // 遍歷選項
            const btn = document.createElement('button'); // 建立按鈕
            btn.className = 'option-btn'; // 設定樣式
            btn.textContent = opt; // 設定文字
            btn.onclick = () => checkAnswer(index, btn); // 設定點擊事件
            optionsEl.appendChild(btn); // 加入畫面
        });
    } else if (currentMode === 'fill') { // 如果是填空題
        // 填空題：生成輸入框和送出按鈕
        const input = document.createElement('input'); // 建立輸入框
        input.type = 'text'; // 設定類型為文字
        input.placeholder = '請輸入程式碼關鍵字...'; // 設定提示文字
        input.className = 'option-btn'; // 重用按鈕樣式但改為輸入框
        input.style.cursor = 'text'; // 設定游標樣式
        input.style.background = '#fff'; // 設定背景白
        input.id = 'fill-answer'; // 設定 ID
        
        const submitBtn = document.createElement('button'); // 建立送出按鈕
        submitBtn.className = 'primary-btn'; // 設定樣式
        submitBtn.textContent = '送出答案'; // 設定文字
        submitBtn.style.marginTop = '10px'; // 設定上邊距
        submitBtn.onclick = () => checkAnswer(null, submitBtn); // 設定點擊事件

        optionsEl.appendChild(input); // 加入輸入框
        optionsEl.appendChild(submitBtn); // 加入按鈕
        input.focus(); // 自動聚焦到輸入框
    }
} // 結束 loadQuestion 函式

function checkAnswer(selectedIndex, selectedBtn) { // 檢查答案的函式
    const currentQ = questions[currentQuestionIndex]; // 取得當前題目
    
    if (currentMode === 'choice' || currentMode === 'tf') { // 如果是選擇題或是非題
        const buttons = optionsEl.querySelectorAll('.option-btn'); // 取得所有選項按鈕
        buttons.forEach(btn => btn.disabled = true); // 禁用所有按鈕，防止重複點擊

        if (selectedIndex === currentQ.answer) { // 如果選擇的索引等於正確答案索引
            selectedBtn.classList.add('correct'); // 為按鈕添加正確樣式 (綠色)
            score++; // 分數加 1
            currentScoreEl.textContent = Math.round((score / questions.length) * 100); // 更新分數顯示
        } else { // 如果答錯
            selectedBtn.classList.add('wrong'); // 為按鈕添加錯誤樣式 (紅色)
            buttons[currentQ.answer].classList.add('correct'); // 顯示正確答案是哪一個
        }
    } else if (currentMode === 'fill') { // 如果是填空題
        const input = document.getElementById('fill-answer'); // 取得輸入框
        const userAns = input.value.trim(); // 取得使用者輸入並去空白
        selectedBtn.disabled = true; // 停用送出按鈕
        input.disabled = true; // 停用輸入框

        if (userAns.toLowerCase() === currentQ.answer.toLowerCase()) { // 比對答案 (忽略大小寫)
            input.style.borderColor = 'var(--correct-color)'; // 設定邊框為綠色
            input.style.backgroundColor = '#e6fffa'; // 設定背景為淺綠
            score++; // 分數加 1
            currentScoreEl.textContent = Math.round((score / questions.length) * 100); // 更新分數
            selectedBtn.textContent = "答對了！🎉"; // 更改按鈕文字
            selectedBtn.style.background = 'var(--correct-color)'; // 設定按鈕背景綠色
        } else { // 如果答錯
            input.style.borderColor = 'var(--wrong-color)'; // 設定邊框為紅色
            input.style.backgroundColor = '#fff5f5'; // 設定背景為淺紅
            selectedBtn.textContent = `答錯了，答案是：${currentQ.answer}`; // 顯示正確答案
            selectedBtn.style.background = 'var(--wrong-color)'; // 設定按鈕背景紅色
        }
    }

    // 顯示下一題按鈕
    nextBtn.style.display = 'inline-block'; // 讓下一題按鈕出現
} // 結束 checkAnswer 函式

function nextQuestion() { // 進入下一題的函式
    currentQuestionIndex++; // 題號加 1
    if (currentQuestionIndex < questions.length) { // 如果還有題目
        loadQuestion(); // 載入下一題
    } else { // 如果已經是最後一題
        showResults(); // 顯示結果畫面
    }
} // 結束 nextQuestion 函式

function showResults() { // 顯示結果畫面的函式
    quizContent.classList.remove('active'); // 隱藏測驗畫面
    resultContent.classList.add('active'); // 顯示結果畫面

    // 隱藏重新測驗按鈕 (強制先繳交成績)
    document.getElementById('restart-btn').style.display = 'none'; // 隱藏按鈕

    // 重置繳交按鈕狀態 (確保重新測驗後可以再次繳交)
    const submitBtn = document.getElementById('submit-btn'); // 取得繳交按鈕
    submitBtn.disabled = false; // 啟用按鈕
    submitBtn.textContent = "繳交成績 (Submit) 📤"; // 重置文字
    submitBtn.style.background = ""; // 重置背景
    submitBtn.style.boxShadow = ""; // 重置陰影

    // 計算分數 (滿分 100)
    const finalScore = Math.round((score / questions.length) * 100); // 計算百分比分數
    finalScoreEl.textContent = finalScore; // 顯示最終分數

    // 評分回饋機制
    let feedback = ""; // 初始化評語
    if (finalScore === 100) { // 如果滿分
        feedback = "太神了！你是 JavaScript 大師！🎉";
    } else if (finalScore >= 80) { // 如果 80 分以上
        feedback = "非常優秀！觀念很清楚喔！👏";
    } else if (finalScore >= 60) { // 如果 60 分以上
        feedback = "還不錯，再複習一下不熟的地方會更強！💪";
    } else { // 如果不及格
        feedback = "別氣餒，多看幾次教學影片，你一定學得會！📚";
    }
    finalFeedbackEl.textContent = feedback; // 顯示評語
} // 結束 showResults 函式

function restartQuiz() { // 重新測驗的函式
    resultContent.classList.remove('active'); // 隱藏結果畫面
    showSelection(); // 回到模式選擇畫面
} // 結束 restartQuiz 函式

function submitScore() { // 繳交成績的函式
    // ★★★ 請將下方的網址換成你剛剛複製的 Google Apps Script 網址 ★★★
    const googleScriptURL = "https://script.google.com/macros/s/AKfycbxyE7-GICRVhLac-9jRTxHc5ESj6mkzu2OP5CHvAGQFyRXw_Kv-DoXwYTeasTIJE0x3/exec"; // Google Apps Script API 網址

    // 1. 取得按鈕並立即鎖定，防止重複點擊
    const submitBtn = document.getElementById('submit-btn'); // 取得繳交按鈕
    submitBtn.disabled = true; // 禁用按鈕
    
    // 製作波浪文字特效 HTML
    const loadingText = "成績繳交中，請稍後... ⏳"; // 設定載入中文字
    submitBtn.innerHTML = loadingText.split('').map((char, i) => // 將文字拆解並加上動畫標籤
        `<span class="wave-char" style="animation-delay: ${i * 0.1}s">${char === ' ' ? '&nbsp;' : char}</span>`
    ).join(''); // 組合回 HTML 字串
    
    submitBtn.style.background = "#ccc"; // 設定按鈕背景為灰色
    submitBtn.style.boxShadow = "none"; // 移除陰影

    const finalScore = Math.round((score / questions.length) * 100); // 計算最終分數
    
    // 定義模式名稱對照表 (轉為中文)
    const modeNames = {
        'choice': '觀念選擇題',
        'tf': '是非判斷題',
        'fill': '程式填空題'
    };

    const data = { // 準備要傳送的資料物件
        dept: studentDept, // 系級
        id: studentID, // 學號
        name: studentName, // 姓名
        mode: modeNames[currentMode] || currentMode, // 測驗模式中文名稱
        score: finalScore, // 分數
        correct_count: score, // 答對題數
        total_count: questions.length // 總題數
    };

    // 傳送資料給 Google Sheets
    // 使用 no-cors 模式以避免跨域問題
    fetch(googleScriptURL, { // 發送 POST 請求
        method: 'POST', // 使用 POST 方法
        mode: 'no-cors', // 設定不使用 CORS (跨域資源共享)
        headers: {
            'Content-Type': 'text/plain' // 設定內容類型
        },
        body: JSON.stringify(data) // 將資料轉為 JSON 字串
    })
    .then(() => { // 請求成功後執行
            isScoreSubmitted = true; // 標記狀態為已繳交
            
            // ★ 新增：將成績寫入本地紀錄
            const now = new Date(); // 取得當前時間
            scoreHistory.push({ // 將紀錄加入陣列
                date: now.toLocaleDateString(), // 日期
                time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), // 時間
                mode: modeNames[currentMode] || currentMode, // 模式
                score: finalScore, // 分數
                correct: score, // 答對數
                total: questions.length // 總題數
            });

            alert('成績已成功繳交並記錄！🎉'); // 顯示成功訊息
            // 更新按鈕狀態為已完成
            submitBtn.textContent = "已繳交 ✔"; // 更改按鈕文字
            submitBtn.style.background = "#4caf50"; // 更改按鈕顏色為綠色
            
            // 繳交成功後，才顯示重新測驗按鈕
            document.getElementById('restart-btn').style.display = 'inline-block'; // 顯示重新測驗按鈕
    })
    .catch(error => { // 如果發生錯誤
        console.error('Error:', error); // 在控制台印出錯誤
        alert('繳交失敗，請檢查網路連線。'); // 顯示失敗訊息
        // 恢復按鈕狀態讓使用者重試
        submitBtn.disabled = false; // 啟用按鈕
        submitBtn.textContent = "繳交成績 (Submit) 📤"; // 還原文字
        submitBtn.style.background = ""; // 還原背景
        submitBtn.style.boxShadow = ""; // 還原陰影
    });
} // 結束 submitScore 函式

// 新增：回到模式選擇頁面 (保留個人資料)
function returnToSelection(fromVideoFinish) { // 回到模式選擇的函式
    // 0. 強制學習機制：如果正在課程中，禁止跳轉
    if (courseScreen.classList.contains('active') && !isVideoWatched) { // 檢查課程畫面是否顯示中 (若已看過影片則不擋)
        alert("請務必看完所有課程教學\n才能進入模式選擇喔！"); // 顯示警告
        return; // 中斷執行
    }

    // ★ 新增：如果正在影片頁面且非點擊完成按鈕，禁止跳轉
    const videoScreen = document.getElementById('video-screen');
    if (videoScreen.classList.contains('active') && fromVideoFinish !== true && !isVideoWatched) { // 若已看過影片則不擋
        alert("請務必看完課程講解影片\n點擊「完成課程」才能進入模式選擇喔！");
        return;
    }

    // ★ 新增：測驗進行中禁止跳轉
    if (quizContent.classList.contains('active')) { // 檢查測驗畫面是否顯示中
        alert("⚠️ 測驗進行中，無法切換模式！\n\n請完成測驗並繳交成績，\n否則將以 0 分計算。"); // 顯示警告
        return; // 中斷執行
    }

    // ★ 新增：成績結算頁面，未繳交禁止跳轉
    if (resultContent.classList.contains('active') && !isScoreSubmitted) { // 檢查是否在結果頁且未繳交
        alert("⚠️ 請先繳交成績！\n\n為了確保您的學習紀錄，\n必須繳交成績後才能離開喔。"); // 顯示警告
        return; // 中斷執行
    }

    // 1. 嘗試同步輸入框資料到變數（防止使用者在首頁輸入完沒按下一步，直接點選單）
    if (studentName === "" || studentID === "" || studentDept === "") { // 如果變數為空
        studentName = studentNameEl.value.trim(); // 嘗試從輸入框取得
        studentID = studentIdEl.value.trim();
        studentDept = studentDeptEl.value.trim();
    }

    // 2. 檢查是否有資料
    if (studentName === "" || studentID === "" || studentDept === "") { // 如果還是為空
        alert("請先輸入個人資料及看完課程後\n才能進入模式選擇喔！"); // 顯示警告
        // 若資料不全，強制回到首頁讓使用者輸入
        startScreen.classList.add('active'); // 顯示首頁
        selectionScreen.classList.remove('active'); // 隱藏其他頁面
        quizContent.classList.remove('active');
        resultContent.classList.remove('active');
        courseScreen.classList.remove('active');
        document.getElementById('video-screen').classList.remove('active'); // 隱藏影片頁
        closeModal(); // 關閉彈窗
        return; // 中斷執行
    }

    // 3. 如果還在首頁（雖然有資料但還沒開始課程），也禁止跳轉，強制走課程流程
    if (startScreen.classList.contains('active')) { // 如果在首頁
        alert("請點擊「下一步」進入課程教學，完成後才能選擇模式喔！"); // 顯示警告
        return; // 中斷執行
    }

    // 4. 資料存在且非課程/首頁狀態，切換到選擇模式畫面
    startScreen.classList.remove('active'); // 隱藏首頁
    quizContent.classList.remove('active'); // 隱藏測驗頁
    resultContent.classList.remove('active'); // 隱藏結果頁
    courseScreen.classList.remove('active'); // 隱藏課程頁
    
    // 新增：離開影片頁面時暫停影片
    if (document.getElementById('video-screen').classList.contains('active')) {
        if (player && typeof player.pauseVideo === 'function') player.pauseVideo();
    }
    document.getElementById('video-screen').classList.remove('active'); // 隱藏影片頁
    selectionScreen.classList.add('active'); // 顯示選擇頁
    
    // 5. 關閉可能開啟的說明視窗
    closeModal(); // 關閉彈窗
} // 結束 returnToSelection 函式

// 新增：回到登記介面 (含測驗中阻擋邏輯)
function goToRegistration() { // 回到登記介面的函式
    // 檢查是否在測驗中
    if (quizContent.classList.contains('active')) { // 如果測驗中
        alert("⚠️ 測驗進行中，無法回到登記介面！\n\n請完成測驗並繳交成績，\n否則將以 0 分計算。"); // 顯示警告
        return; // 中斷執行
    }

    // ★ 新增：成績結算頁面，未繳交禁止跳轉
    if (resultContent.classList.contains('active') && !isScoreSubmitted) { // 如果未繳交成績
        alert("⚠️ 請先繳交成績！\n\n為了確保您的學習紀錄，\n必須繳交成績後才能離開喔。"); // 顯示警告
        return; // 中斷執行
    }

    // 若非測驗中，則重新整理頁面回到初始狀態
    window.location.reload(); // 重新整理網頁
} // 結束 goToRegistration 函式

// 新增：前往講解影片頁面 (含測驗中阻擋邏輯)
function goToVideo() {
    // 檢查是否在測驗中
    if (quizContent.classList.contains('active')) {
        alert("⚠️ 測驗進行中，無法觀看影片！\n\n請完成測驗並繳交成績，\n否則將以 0 分計算。");
        return;
    }

    // 成績結算頁面，未繳交禁止跳轉
    if (resultContent.classList.contains('active') && !isScoreSubmitted) {
        alert("⚠️ 請先繳交成績！\n\n為了確保您的學習紀錄，\n必須繳交成績後才能離開喔。");
        return;
    }

    // 強制學習機制：如果在首頁 (登記介面)
    if (startScreen.classList.contains('active')) {
        alert("請先輸入個人資料\n再完成課程才能觀看講解影片。");
        return;
    }

    // 強制學習機制：如果在課程中
    if (courseScreen.classList.contains('active')) {
        alert("請務必依序完成課程教學\n才能觀看講解影片喔！");
        return;
    }

    // 隱藏其他頁面並顯示影片頁
    startScreen.classList.remove('active');
    quizContent.classList.remove('active');
    resultContent.classList.remove('active');
    courseScreen.classList.remove('active');
    selectionScreen.classList.remove('active');
    document.getElementById('video-screen').classList.add('active');
    closeModal(); // 關閉可能開啟的說明視窗
}

// 新增：開啟成績紀錄視窗
function openScoreHistory() { // 開啟成績紀錄的函式
    const historyModal = document.getElementById('score-history-modal'); // 取得紀錄彈窗
    const historyBody = document.getElementById('score-history-body'); // 取得內容區域
    
    if (scoreHistory.length === 0) { // 如果沒有紀錄
        historyBody.innerHTML = '<p style="text-align: center; color: var(--text-secondary); padding: 20px;">目前尚無測驗紀錄 📝<br><span style="font-size:0.9rem">請先完成測驗並繳交成績</span></p>'; // 顯示無紀錄訊息
    } else { // 如果有紀錄
        let html = '<div style="display: flex; flex-direction: column; gap: 15px;">'; // 建立列表容器
        // 反轉陣列讓最新的顯示在最上面
        [...scoreHistory].reverse().forEach((record, index) => { // 遍歷紀錄
            html += ` 
                <div style="
                    background: rgba(255,255,255,0.4); 
                    padding: 15px; 
                    border-radius: 15px; 
                    border: 1px solid rgba(255,255,255,0.5);
                    display: flex;
                    flex-direction: column;
                    gap: 5px;
                    box-shadow: 0 2px 10px rgba(0,0,0,0.05);
                ">
                    <div style="font-size: 0.85rem; color: #666; display: flex; justify-content: space-between;">
                        <span>📅 ${record.date} ${record.time}</span>
                        <span style="font-weight: bold; opacity: 0.5;">#${scoreHistory.length - index}</span>
                    </div>
                    <div style="font-size: 1.1rem; font-weight: bold; color: var(--text-color);">
                        ${record.mode}
                    </div>
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 5px;">
                        <span style="font-size: 1.2rem; color: ${record.score >= 60 ? 'var(--correct-color)' : 'var(--wrong-color)'}; font-weight: 800;">
                            ${record.score} 分
                        </span>
                        <span style="background: rgba(0,0,0,0.05); padding: 4px 10px; border-radius: 10px; font-size: 0.9rem; color: var(--text-secondary);">
                              ${record.correct} /  ${record.total}
                        </span>
                    </div>
                </div>
            `;
        });
        html += '</div>'; // 結束列表容器
        historyBody.innerHTML = html; // 插入 HTML
    }
    
    historyModal.style.display = 'block'; // 顯示彈窗
} // 結束 openScoreHistory 函式

function closeScoreHistory() { // 關閉成績紀錄的函式
    document.getElementById('score-history-modal').style.display = 'none'; // 隱藏彈窗
} // 結束 closeScoreHistory 函式

// 漢堡選單切換功能
function toggleMenu() { // 切換選單顯示的函式
    const nav = document.getElementById('site-nav'); // 取得導覽列
    const hamburger = document.querySelector('.hamburger-menu'); // 取得漢堡按鈕
    nav.classList.toggle('active'); // 切換 active 類別 (顯示/隱藏)
    hamburger.classList.toggle('active'); // 切換按鈕動畫狀態
} // 結束 toggleMenu 函式

// 點擊選單外部關閉選單
document.addEventListener('click', function(event) { // 監聽全域點擊事件
    const nav = document.getElementById('site-nav'); // 取得導覽列
    const hamburger = document.querySelector('.hamburger-menu'); // 取得漢堡按鈕
    const isClickInside = nav.contains(event.target) || hamburger.contains(event.target); // 判斷是否點擊在選單或按鈕內
    
    if (!isClickInside && nav.classList.contains('active')) { // 如果點擊外部且選單是開啟的
        nav.classList.remove('active'); // 關閉選單
        hamburger.classList.remove('active'); // 還原按鈕狀態
    }
}); // 結束 click 監聽

// 注意：這裡不再自動呼叫 loadQuestion()，而是等待使用者點擊「開始挑戰」

// 新增：監聽頁面重整或關閉事件，若在測驗中則強制送出 0 分
window.addEventListener('beforeunload', function(e) { // 監聽頁面卸載事件 (重整、關閉)
    // 只有在測驗畫面 (quizContent active) 時才觸發
    if (quizContent.classList.contains('active')) { // 如果測驗正在進行中
        const googleScriptURL = "https://script.google.com/macros/s/AKfycbxyE7-GICRVhLac-9jRTxHc5ESj6mkzu2OP5CHvAGQFyRXw_Kv-DoXwYTeasTIJE0x3/exec"; // API 網址
        
        const modeNames = { // 模式名稱對照
            'choice': '觀念選擇題',
            'tf': '是非判斷題',
            'fill': '程式填空題'
        };

        const data = { // 準備 0 分資料
            dept: studentDept,
            id: studentID,
            name: studentName,
            mode: (modeNames[currentMode] || currentMode) + " (重整/跳離)", // 特別標記為異常狀態
            score: 0, // 強制 0 分
            correct_count: 0,
            total_count: questions.length || 20
        };

        // 使用 sendBeacon 確保資料能送出 (fetch 在頁面關閉時可能會被取消)
        const blob = new Blob([JSON.stringify(data)], { type: 'text/plain' }); // 建立 Blob 物件
        navigator.sendBeacon(googleScriptURL, blob); // 使用 Beacon API 發送資料
    }
}); // 結束 beforeunload 監聽

// --- YouTube API 整合 ---
var player; // 定義全域播放器變數

function onYouTubeIframeAPIReady() { // API 準備好時自動呼叫
    player = new YT.Player('video-iframe', {
        events: {
            'onStateChange': onPlayerStateChange
        }
    });
}

function onPlayerStateChange(event) { // 監聽播放狀態改變
    // YT.PlayerState.ENDED 的值為 0，代表影片播放結束
    if (event.data == YT.PlayerState.ENDED) { 
        document.getElementById('complete-course-btn').style.display = 'inline-block'; // 顯示完成按鈕
        isVideoWatched = true; // 標記影片已完整觀看
    }
}

// 載入 YouTube IFrame API
var tag = document.createElement('script');
tag.src = "https://www.youtube.com/iframe_api";
var firstScriptTag = document.getElementsByTagName('script')[0];
firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);