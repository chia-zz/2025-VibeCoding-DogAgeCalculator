// 設置最大日期為今天
document.getElementById("birthdate").max = new Date()
  .toISOString()
  .split("T")[0];

// 頁面載入時恢復保存的資料
window.addEventListener("DOMContentLoaded", function () {
  loadSavedData();
});

// 頭像點擊事件
document
  .getElementById("avatar-container")
  .addEventListener("click", function () {
    const fileInput = document.createElement("input");
    fileInput.type = "file";
    fileInput.accept = "image/*";

    fileInput.addEventListener("change", function (e) {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = function (event) {
          const img = document.getElementById("avatar-img");
          img.src = event.target.result;

          // 保存到localStorage
          localStorage.setItem("dogAvatar", event.target.result);
        };
        reader.readAsDataURL(file);
      }
    });

    fileInput.click();
  });

// AAHA 標準對照表
const aahaTable = {
  small: [
    {
      max: 0.5,
      human: 0,
      stage: "幼犬期",
      desc: "快速成長階段，需要特別照顧和營養",
    },
    {
      max: 1,
      human: 15,
      stage: "幼犬期",
      desc: "快速成長階段，需要特別照顧和營養",
    },
    { max: 2, human: 24, stage: "青年期", desc: "活力充沛，適合訓練和社交化" },
    { max: 3, human: 28, stage: "青年期", desc: "活力充沛，適合訓練和社交化" },
    { max: 6, human: 40, stage: "成年期", desc: "身心成熟，維持良好健康習慣" },
    { max: 10, human: 56, stage: "熟齡期", desc: "開始注意關節和健康檢查" },
    {
      max: Infinity,
      human: 60,
      stage: "老年期",
      desc: "需要更多關愛與醫療照護",
    },
  ],
  medium: [
    {
      max: 0.5,
      human: 0,
      stage: "幼犬期",
      desc: "快速成長階段，需要特別照顧和營養",
    },
    {
      max: 1,
      human: 15,
      stage: "幼犬期",
      desc: "快速成長階段，需要特別照顧和營養",
    },
    { max: 2, human: 24, stage: "青年期", desc: "活力充沛，適合訓練和社交化" },
    { max: 3, human: 28, stage: "青年期", desc: "活力充沛，適合訓練和社交化" },
    { max: 7, human: 47, stage: "成年期", desc: "身心成熟，維持良好健康習慣" },
    { max: 10, human: 60, stage: "熟齡期", desc: "開始注意關節和健康檢查" },
    {
      max: Infinity,
      human: 65,
      stage: "老年期",
      desc: "需要更多關愛與醫療照護",
    },
  ],
  large: [
    {
      max: 0.5,
      human: 0,
      stage: "幼犬期",
      desc: "快速成長階段，需要特別照顧和營養",
    },
    {
      max: 1,
      human: 15,
      stage: "幼犬期",
      desc: "快速成長階段，需要特別照顧和營養",
    },
    { max: 2, human: 24, stage: "青年期", desc: "活力充沛，適合訓練和社交化" },
    { max: 3, human: 28, stage: "青年期", desc: "活力充沛，適合訓練和社交化" },
    { max: 5, human: 36, stage: "成年期", desc: "身心成熟，維持良好健康習慣" },
    { max: 7, human: 50, stage: "熟齡期", desc: "開始注意關節和健康檢查" },
    {
      max: Infinity,
      human: 55,
      stage: "老年期",
      desc: "需要更多關愛與醫療照護",
    },
  ],
  giant: [
    {
      max: 0.5,
      human: 0,
      stage: "幼犬期",
      desc: "快速成長階段，需要特別照顧和營養",
    },
    {
      max: 1,
      human: 15,
      stage: "幼犬期",
      desc: "快速成長階段，需要特別照顧和營養",
    },
    { max: 2, human: 24, stage: "青年期", desc: "活力充沛，適合訓練和社交化" },
    { max: 3, human: 28, stage: "青年期", desc: "活力充沛，適合訓練和社交化" },
    { max: 5, human: 36, stage: "成年期", desc: "身心成熟，維持良好健康習慣" },
    { max: 6, human: 49, stage: "熟齡期", desc: "開始注意關節和健康檢查" },
    {
      max: Infinity,
      human: 56,
      stage: "老年期",
      desc: "需要更多關愛與醫療照護",
    },
  ],
};

const sizeNames = {
  small: "小型犬",
  medium: "中型犬",
  large: "大型犬",
  giant: "巨型犬",
};

function calculateAge(birthdate) {
  const now = new Date();
  const birth = new Date(birthdate);
  const diffMs = now - birth;
  const years = diffMs / (1000 * 60 * 60 * 24 * 365.25);
  const months = diffMs / (1000 * 60 * 60 * 24 * 30.44);
  return { years, months };
}

function getAAHAInfo(dogYears, size) {
  const table = aahaTable[size];
  for (let entry of table) {
    if (dogYears <= entry.max) {
      return entry;
    }
  }
  return table[table.length - 1];
}

function saveData() {
  const dogname = document.getElementById("dogname").value.trim();
  const birthdate = document.getElementById("birthdate").value;
  const size = document.getElementById("size").value;

  const data = {
    dogname,
    birthdate,
    size,
  };

  localStorage.setItem("dogAgeCalculator", JSON.stringify(data));
}

function loadSavedData() {
  const savedData = localStorage.getItem("dogAgeCalculator");
  const savedAvatar = localStorage.getItem("dogAvatar");

  if (savedData) {
    const data = JSON.parse(savedData);
    document.getElementById("dogname").value = data.dogname || "";
    document.getElementById("birthdate").value = data.birthdate || "";
    document.getElementById("size").value = data.size || "small";
  }

  if (savedAvatar) {
    document.getElementById("avatar-img").src = savedAvatar;
  }
}

function clearData() {
  localStorage.removeItem("dogAgeCalculator");
  localStorage.removeItem("dogAvatar");

  document.getElementById("dogname").value = "";
  document.getElementById("birthdate").value = "";
  document.getElementById("size").value = "small";
  document.getElementById("avatar-img").src =
    "https://media.istockphoto.com/id/1347108405/zh/向量/cute-border-collie-dog-cartoon-vector-illustration.jpg";
  document.getElementById("results").classList.remove("show");

  showMessage("資料已清除", "success");
}

function showMessage(text, type) {
  const messageEl = document.getElementById("message");
  messageEl.textContent = text;
  messageEl.className = `message ${type}`;
  messageEl.style.display = "block";

  setTimeout(() => {
    messageEl.style.display = "none";
  }, 3000);
}

function calculate() {
  const dogname = document.getElementById("dogname").value.trim();
  const birthdate = document.getElementById("birthdate").value;
  const size = document.getElementById("size").value;

  if (!birthdate) {
    showMessage("請選擇狗狗的出生日期！", "error");
    return;
  }

  const age = calculateAge(birthdate);

  if (age.years < 0) {
    showMessage("出生日期不能是未來日期！", "error");
    return;
  }

  // 保存資料到localStorage
  saveData();

  const aahaInfo = getAAHAInfo(age.years, size);
  const displayName = dogname || "你的狗狗";

  const html = `
                <div class="result-card">
                    <div class="dog-name">🐕 ${displayName} 🐕</div>
                    
                    <div class="result-header">
                        <div class="result-title">年齡資訊</div>
                        <div class="size-badge">${sizeNames[size]}</div>
                    </div>
                    
                    <div class="age-display">
                        <div class="age-box">
                            <div class="age-label">狗狗實際年齡</div>
                            <div class="age-value">
                                ${Math.floor(
                                  age.years
                                )}<span class="age-unit">歲</span>
                                ${Math.floor(
                                  age.months % 12
                                )}<span class="age-unit">月</span>
                            </div>
                        </div>
                        <div class="age-box">
                            <div class="age-label">相當於人類</div>
                            <div class="age-value">
                                ${
                                  aahaInfo.human
                                }<span class="age-unit">歲</span>
                            </div>
                        </div>
                    </div>

                    <div class="life-stage">
                        <div class="life-stage-title">🌟 生命階段：${
                          aahaInfo.stage
                        }</div>
                        <div class="life-stage-desc">${aahaInfo.desc}</div>
                    </div>

                    <div class="method-info">
                        <h4>📊 AAHA 標準說明</h4>
                        <p>美國動物醫院協會 (AAHA) 根據不同體型狗狗的生理發育特徵，建立的年齡對照標準。大型犬因為老化較快，相同年齡會對應到較高的人類年齡。此標準廣泛應用於獸醫臨床實務中。</p>
                    </div>
                </div>
            `;

  document.getElementById("results").innerHTML = html;
  document.getElementById("results").classList.add("show");
}
