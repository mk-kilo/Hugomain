// JXZNE AI partner referral destination. Do not place private credentials here.
const PARTNER_URL = 'https://ofox.io/x/jtoken';
document.querySelectorAll('a.js-partner').forEach((link) => {
  link.href = PARTNER_URL;
  link.target = '_blank';
  link.rel = 'sponsored noopener';
});

const recommendations = {
  code: ['编程与 Agent','优先比较 GPT 与 Claude 系列，关注代码能力、工具调用、延迟和实际单价。复杂任务也可以测试其他模型。','建议对比：GPT · Claude'],
  write: ['写作与办公','可以从 Claude、GPT、Qwen 系列开始，结合中文表达、长文档能力、输出质量与成本进行试用。','建议对比：Claude · GPT · Qwen'],
  reason: ['复杂推理','从 GPT、DeepSeek 等推理模型开始，使用自己的真实任务对比正确率、响应速度与调用成本。','建议对比：GPT · DeepSeek'],
  budget: ['成本优先','从 Gemini Flash、Qwen、DeepSeek 等系列筛选，先查看实时输入/输出价格及速率限制，再做小样本测试。','建议对比：Gemini · Qwen · DeepSeek']
};
const options = document.querySelectorAll('.usecase');
options.forEach((button) => button.addEventListener('click', () => {
  options.forEach((item) => { const selected = item === button; item.classList.toggle('active',selected); item.setAttribute('aria-pressed',String(selected)); });
  const selected = recommendations[button.dataset.case];
  if (!selected) return;
  document.getElementById('rec-title').textContent = typeof translate === 'function' ? translate(selected[0],localeSelect?.value || 'zh-CN') : selected[0];
  document.getElementById('rec-desc').textContent = typeof translate === 'function' ? translate(selected[1],localeSelect?.value || 'zh-CN') : selected[1];
  document.getElementById('rec-tags').textContent = typeof translate === 'function' ? translate(selected[2],localeSelect?.value || 'zh-CN') : selected[2];
}));

// Locale priority: saved preference > browser language > English. Does not require location tracking.
const i18n = {"zh-TW":{"401 / 404 / 429 怎么查":"401 / 404 / 429 怎麼查","按官方标价测算月费":"按官方標價測算月費","Codex 第三方 API →":"Codex 第三方 API →","Claude Code 第三方 API →":"Claude Code 第三方 API →","Claude Code 第三方 API":"Claude Code 第三方 API","Codex 第三方 API":"Codex 第三方 API","编程 Agent 月费测算":"程式 Agent 月費測算","AI 编程工具":"AI 程式工具","智能选型":"智能選型","模型":"模型","价格":"價格","开发者":"開發者","获取 API Key":"取得 API Key","新用户福利 · 合作平台注册首充优惠":"新用戶福利 · 合作平台首次儲值優惠","查看活动 →":"查看活動 →","一个 API，调用":"一個 API，調用","全球主流 AI 模型":"全球主流 AI 模型","GPT、Claude、Gemini、DeepSeek、Qwen，一站式选模型、统一接入。先找到适合你的模型，再去合作平台开通 API。":"GPT、Claude、Gemini、DeepSeek、Qwen，一站式選模型、統一接入。先選擇適合的模型，再到合作平台開通 API。","领取新人优惠 · 获取 API Key →":"領取新人優惠 · 取得 API Key →","30 秒找到合适模型":"30 秒找到適合的模型","为 Codex、Claude Code、Cursor 用户准备":"專為 Codex、Claude Code、Cursor 使用者打造","使用 AI 编程工具更高效地构建应用。先了解各工具的第三方 API 配置方式，再选择合适的模型入口。":"先了解各工具的第三方 API 設定，再選擇合適的模型入口。","面向代码仓库的编程智能体。可在配置中管理模型提供商；第三方端点的具体支持需单独验证。":"Codex 可設定模型供應商；第三方端點的支援須另外驗證。","适合终端编程、代码理解与工程自动化。官方支持 LLM 网关配置，具体服务必须匹配 Anthropic API 格式。":"Claude Code 支援 LLM 閘道；服務需符合 Anthropic API 格式。","AI 代码编辑器，可自带部分提供商 API Key。特殊功能可能仍使用 Cursor 内置模型，第三方兼容性以实际验证为准。":"Cursor 支援部分外部 API Key；特殊功能仍可能使用內建模型。","配置文档 ↗":"設定文件 ↗","查看 API 方案 →":"查看 API 方案 →","兼容提示：JXZNE AI 与上述工具品牌无隶属或官方合作关系。Ofox 的具体 API 协议、模型支持及第三方工具兼容性请在付费前核实。购买 Ofox API 额度不等于购买 Codex、Claude Code 或 Cursor 的官方订阅。":"JXZNE AI 與上述品牌無官方合作關係。付費前請確認 Ofox API 和工具的相容性。購買 API 額度不代表購買工具訂閱。","不知道选哪个模型？":"不知道選哪個模型？","选择你的主要用途，我们给你一份入门选型建议。无需注册就能先了解。":"選擇主要用途，免費取得入門建議。","你最常用 AI 做什么？":"你最常用 AI 做什麼？","编程 / Agent":"程式開發 / Agent","写作 / 办公":"寫作 / 辦公","复杂推理":"複雜推理","高性价比":"高性價比","编程与 Agent":"程式開發與 Agent","优先比较 GPT 与 Claude 系列，关注代码能力、工具调用、延迟和实际单价。复杂任务也可以测试其他模型。":"優先比較 GPT 和 Claude 的程式能力、工具調用、延遲與費用。","建议对比：GPT · Claude":"建議比較：GPT · Claude","按推荐开始使用 →":"按建議開始使用 →","最终模型支持与价格以合作平台为准":"支援模型與價格以合作平台為準","一个入口，按场景选模型":"一個入口，依用途選模型","先按量使用，再按规模优化":"按量使用，按規模最佳化","查看实时价格与新人优惠 →":"查看即時價格和優惠 →","3 步开启你的第一个 AI API":"3 步開通 AI API","立即注册 · 查看新人福利 →":"立即註冊 · 查看福利 →","常见问题":"常見問題","选对模型，从第一个 Key 开始":"選對模型，從第一把 Key 開始","注册并查看新人福利 →":"註冊並查看福利 →","通过专属渠道注册":"透過專屬連結註冊","选择模型并开通":"選模型並開通","获取 Key，开始调用":"取得 Key，開始調用"},"en":{"AI 编程工具":"AI coding tools","智能选型":"Model finder","模型":"Models","价格":"Pricing","开发者":"Developers","获取 API Key":"Get API key","新用户福利 · 合作平台注册首充优惠":"New-user offer · Partner signup benefits","查看活动 →":"View offer →","一个 API，调用":"One API for","全球主流 AI 模型":"the world's leading AI models","GPT、Claude、Gemini、DeepSeek、Qwen，一站式选模型、统一接入。先找到适合你的模型，再去合作平台开通 API。":"Compare GPT, Claude, Gemini, DeepSeek and Qwen in one place. Find the right model, then activate your API through our partner.","领取新人优惠 · 获取 API Key →":"Claim new-user offer · Get API key →","30 秒找到合适模型":"Find your model in 30 seconds","为 Codex、Claude Code、Cursor 用户准备":"Built for Codex, Claude Code & Cursor users","使用 AI 编程工具更高效地构建应用。先了解各工具的第三方 API 配置方式，再选择合适的模型入口。":"Explore each tool's third-party API configuration before choosing your model access.","面向代码仓库的编程智能体。可在配置中管理模型提供商；第三方端点的具体支持需单独验证。":"A coding agent for repositories. Custom model providers can be configured; verify third-party endpoint support.","适合终端编程、代码理解与工程自动化。官方支持 LLM 网关配置，具体服务必须匹配 Anthropic API 格式。":"Terminal-based coding and automation. LLM gateways are supported when they expose a compatible Anthropic API.","AI 代码编辑器，可自带部分提供商 API Key。特殊功能可能仍使用 Cursor 内置模型，第三方兼容性以实际验证为准。":"AI code editor with limited bring-your-own-key support. Some features still require Cursor-hosted models.","配置文档 ↗":"Setup docs ↗","查看 API 方案 →":"Explore API options →","兼容提示：JXZNE AI 与上述工具品牌无隶属或官方合作关系。Ofox 的具体 API 协议、模型支持及第三方工具兼容性请在付费前核实。购买 Ofox API 额度不等于购买 Codex、Claude Code 或 Cursor 的官方订阅。":"JXZNE AI is independent of these brands. Check actual Ofox API/tool compatibility before paying. API credits do not include subscriptions to these tools.","不知道选哪个模型？":"Not sure which model to choose?","选择你的主要用途，我们给你一份入门选型建议。无需注册就能先了解。":"Choose your task for a free starting recommendation.","你最常用 AI 做什么？":"What will you use AI for?","编程 / Agent":"Coding / Agents","写作 / 办公":"Writing / Work","复杂推理":"Deep reasoning","高性价比":"Budget friendly","编程与 Agent":"Coding and agents","优先比较 GPT 与 Claude 系列，关注代码能力、工具调用、延迟和实际单价。复杂任务也可以测试其他模型。":"Compare GPT and Claude for code quality, tool use, latency and cost. Test with your own tasks.","建议对比：GPT · Claude":"Compare: GPT · Claude","按推荐开始使用 →":"Get started →","最终模型支持与价格以合作平台为准":"Actual models and pricing depend on the partner platform.","一个入口，按场景选模型":"One place for every use case","先按量使用，再按规模优化":"Pay for usage, scale when ready","查看实时价格与新人优惠 →":"View prices & new-user offer →","3 步开启你的第一个 AI API":"Start your first AI API in 3 steps","立即注册 · 查看新人福利 →":"Sign up · Explore new-user offer →","常见问题":"Frequently asked questions","选对模型，从第一个 Key 开始":"The right model starts with one key","注册并查看新人福利 →":"Sign up & explore benefits →","通过专属渠道注册":"Sign up through your referral link","选择模型并开通":"Choose a model and activate","获取 Key，开始调用":"Get a key and start building"},"ja":{"AI 编程工具":"AIコーディングツール","智能选型":"モデル診断","模型":"モデル","价格":"料金","开发者":"開発者","获取 API Key":"APIキー取得","新用户福利 · 合作平台注册首充优惠":"新規ユーザー特典 · 提携先の初回購入特典","查看活动 →":"特典を見る →","一个 API，调用":"1つのAPIで","全球主流 AI 模型":"世界の主要AIモデルを利用","GPT、Claude、Gemini、DeepSeek、Qwen，一站式选模型、统一接入。先找到适合你的模型，再去合作平台开通 API。":"GPT、Claude、Gemini、DeepSeek、Qwenを一か所で比較。モデルを選んで提携先でAPIを開始。","领取新人优惠 · 获取 API Key →":"新規特典を確認 · APIキー取得 →","30 秒找到合适模型":"30秒でモデルを探す","为 Codex、Claude Code、Cursor 用户准备":"Codex・Claude Code・Cursorユーザー向け","使用 AI 编程工具更高效地构建应用。先了解各工具的第三方 API 配置方式，再选择合适的模型入口。":"ツールの外部API設定を確認し、適切なモデル接続を選びましょう。","面向代码仓库的编程智能体。可在配置中管理模型提供商；第三方端点的具体支持需单独验证。":"コード開発向けエージェント。モデルプロバイダーを設定できますが外部接続は要確認。","适合终端编程、代码理解与工程自动化。官方支持 LLM 网关配置，具体服务必须匹配 Anthropic API 格式。":"ターミナルでの開発向け。Anthropic API互換のLLMゲートウェイに対応。","AI 代码编辑器，可自带部分提供商 API Key。特殊功能可能仍使用 Cursor 内置模型，第三方兼容性以实际验证为准。":"AIコードエディター。外部キーは一部機能のみ対応。","配置文档 ↗":"設定ガイド ↗","查看 API 方案 →":"APIプランを見る →","兼容提示：JXZNE AI 与上述工具品牌无隶属或官方合作关系。Ofox 的具体 API 协议、模型支持及第三方工具兼容性请在付费前核实。购买 Ofox API 额度不等于购买 Codex、Claude Code 或 Cursor 的官方订阅。":"JXZNE AIは各ブランドの公式提携先ではありません。購入前にOfoxとの互換性を確認してください。API残高に各ツールの契約は含まれません。","不知道选哪个模型？":"モデル選びに迷っていますか？","选择你的主要用途，我们给你一份入门选型建议。无需注册就能先了解。":"用途を選んで無料でモデルの目安を確認。","你最常用 AI 做什么？":"AIで何をしますか？","编程 / Agent":"開発 / Agent","写作 / 办公":"執筆 / 仕事","复杂推理":"高度な推論","高性价比":"低コスト重視","编程与 Agent":"開発とAgent","优先比较 GPT 与 Claude 系列，关注代码能力、工具调用、延迟和实际单价。复杂任务也可以测试其他模型。":"GPTとClaudeのコード品質、ツール利用、速度、料金を比較しましょう。","建议对比：GPT · Claude":"比較候補：GPT · Claude","按推荐开始使用 →":"利用を始める →","最终模型支持与价格以合作平台为准":"対応モデルと料金は提携先の表示が優先されます。","一个入口，按场景选模型":"用途に合わせたモデル選び","先按量使用，再按规模优化":"従量課金で柔軟に拡張","查看实时价格与新人优惠 →":"料金と新規特典を見る →","3 步开启你的第一个 AI API":"3ステップでAPI開始","立即注册 · 查看新人福利 →":"登録して特典を見る →","常见问题":"よくある質問","选对模型，从第一个 Key 开始":"最適なモデルを1つのキーから","注册并查看新人福利 →":"新規登録・特典を見る →","通过专属渠道注册":"専用リンクから登録","选择模型并开通":"モデルを選んで利用開始","获取 Key，开始调用":"キーを取得して接続"},"ko":{"AI 编程工具":"AI 코딩 도구","智能选型":"모델 추천","模型":"모델","价格":"가격","开发者":"개발자","获取 API Key":"API 키 받기","新用户福利 · 合作平台注册首充优惠":"신규 사용자 혜택 · 파트너 가입 특전","查看活动 →":"혜택 보기 →","一个 API，调用":"하나의 API로","全球主流 AI 模型":"주요 글로벌 AI 모델 사용","GPT、Claude、Gemini、DeepSeek、Qwen，一站式选模型、统一接入。先找到适合你的模型，再去合作平台开通 API。":"GPT, Claude, Gemini, DeepSeek, Qwen을 비교하고 파트너를 통해 API를 시작하세요.","领取新人优惠 · 获取 API Key →":"신규 혜택 확인 · API 키 받기 →","30 秒找到合适模型":"30초 모델 추천","为 Codex、Claude Code、Cursor 用户准备":"Codex·Claude Code·Cursor 사용자용","使用 AI 编程工具更高效地构建应用。先了解各工具的第三方 API 配置方式，再选择合适的模型入口。":"도구의 외부 API 설정을 확인하고 적합한 모델을 선택하세요.","面向代码仓库的编程智能体。可在配置中管理模型提供商；第三方端点的具体支持需单独验证。":"코드 작업용 에이전트. 공급자 설정이 가능하지만 외부 호환성은 확인해야 합니다.","适合终端编程、代码理解与工程自动化。官方支持 LLM 网关配置，具体服务必须匹配 Anthropic API 格式。":"터미널 기반 코딩 도구. 호환되는 Anthropic API 게이트웨이를 지원합니다.","AI 代码编辑器，可自带部分提供商 API Key。特殊功能可能仍使用 Cursor 内置模型，第三方兼容性以实际验证为准。":"AI 코드 에디터. 외부 API 키는 일부 기능에서만 지원됩니다.","配置文档 ↗":"설정 문서 ↗","查看 API 方案 →":"API 옵션 보기 →","兼容提示：JXZNE AI 与上述工具品牌无隶属或官方合作关系。Ofox 的具体 API 协议、模型支持及第三方工具兼容性请在付费前核实。购买 Ofox API 额度不等于购买 Codex、Claude Code 或 Cursor 的官方订阅。":"JXZNE AI는 해당 브랜드의 공식 파트너가 아닙니다. 결제 전 Ofox 호환성을 확인하세요. API 크레딧은 도구 구독을 포함하지 않습니다.","不知道选哪个模型？":"어떤 모델이 좋을까요?","选择你的主要用途，我们给你一份入门选型建议。无需注册就能先了解。":"용도를 선택하면 무료 추천을 제공합니다.","你最常用 AI 做什么？":"AI로 무엇을 하시나요?","编程 / Agent":"코딩 / Agent","写作 / 办公":"글쓰기 / 업무","复杂推理":"심화 추론","高性价比":"비용 절감","编程与 Agent":"코딩 및 Agent","优先比较 GPT 与 Claude 系列，关注代码能力、工具调用、延迟和实际单价。复杂任务也可以测试其他模型。":"GPT와 Claude의 코드 품질, 도구 호출, 속도, 비용을 비교해 보세요.","建议对比：GPT · Claude":"비교 추천: GPT · Claude","按推荐开始使用 →":"시작하기 →","最终模型支持与价格以合作平台为准":"모델과 가격은 파트너 플랫폼 기준입니다.","一个入口，按场景选模型":"용도별 모델 선택","先按量使用，再按规模优化":"사용량 기반 결제","查看实时价格与新人优惠 →":"가격 및 신규 혜택 보기 →","3 步开启你的第一个 AI API":"3단계로 API 시작","立即注册 · 查看新人福利 →":"가입하고 혜택 확인 →","常见问题":"자주 묻는 질문","选对模型，从第一个 Key 开始":"하나의 키로 시작하세요","注册并查看新人福利 →":"가입 및 혜택 확인 →","通过专属渠道注册":"전용 링크로 가입","选择模型并开通":"모델 선택 및 활성화","获取 Key，开始调用":"키 발급 후 연결"},"vi":{"AI 编程工具":"Công cụ lập trình AI","智能选型":"Chọn mô hình","模型":"Mô hình","价格":"Giá","开发者":"Nhà phát triển","获取 API Key":"Lấy API key","新用户福利 · 合作平台注册首充优惠":"Ưu đãi người mới · Đăng ký qua đối tác","查看活动 →":"Xem ưu đãi →","一个 API，调用":"Một API cho","全球主流 AI 模型":"các mô hình AI hàng đầu","GPT、Claude、Gemini、DeepSeek、Qwen，一站式选模型、统一接入。先找到适合你的模型，再去合作平台开通 API。":"So sánh GPT, Claude, Gemini, DeepSeek, Qwen và kích hoạt API qua đối tác.","领取新人优惠 · 获取 API Key →":"Nhận ưu đãi · Lấy API key →","30 秒找到合适模型":"Chọn mô hình trong 30 giây","为 Codex、Claude Code、Cursor 用户准备":"Dành cho người dùng Codex, Claude Code, Cursor","使用 AI 编程工具更高效地构建应用。先了解各工具的第三方 API 配置方式，再选择合适的模型入口。":"Kiểm tra cấu hình API bên thứ ba trước khi chọn dịch vụ.","面向代码仓库的编程智能体。可在配置中管理模型提供商；第三方端点的具体支持需单独验证。":"Tác nhân lập trình. Hỗ trợ cấu hình nhà cung cấp; cần xác minh điểm cuối bên thứ ba.","适合终端编程、代码理解与工程自动化。官方支持 LLM 网关配置，具体服务必须匹配 Anthropic API 格式。":"Lập trình trên terminal. Hỗ trợ cổng LLM tương thích Anthropic API.","AI 代码编辑器，可自带部分提供商 API Key。特殊功能可能仍使用 Cursor 内置模型，第三方兼容性以实际验证为准。":"Trình soạn thảo AI. API key riêng chỉ dùng được với một số tính năng.","配置文档 ↗":"Tài liệu ↗","查看 API 方案 →":"Xem gói API →","兼容提示：JXZNE AI 与上述工具品牌无隶属或官方合作关系。Ofox 的具体 API 协议、模型支持及第三方工具兼容性请在付费前核实。购买 Ofox API 额度不等于购买 Codex、Claude Code 或 Cursor 的官方订阅。":"JXZNE AI không liên kết chính thức với các thương hiệu này. Xác minh tương thích trước khi trả phí; tín dụng API không bao gồm thuê bao công cụ.","不知道选哪个模型？":"Chưa biết chọn mô hình nào?","选择你的主要用途，我们给你一份入门选型建议。无需注册就能先了解。":"Chọn nhu cầu để nhận gợi ý miễn phí.","你最常用 AI 做什么？":"Bạn dùng AI để làm gì?","编程 / Agent":"Lập trình / Agent","写作 / 办公":"Viết / Công việc","复杂推理":"Suy luận","高性价比":"Tiết kiệm","编程与 Agent":"Lập trình và Agent","优先比较 GPT 与 Claude 系列，关注代码能力、工具调用、延迟和实际单价。复杂任务也可以测试其他模型。":"So sánh GPT và Claude về mã nguồn, gọi công cụ, độ trễ và chi phí.","建议对比：GPT · Claude":"So sánh: GPT · Claude","按推荐开始使用 →":"Bắt đầu →","最终模型支持与价格以合作平台为准":"Mô hình và giá theo nền tảng đối tác.","一个入口，按场景选模型":"Một nơi chọn mọi mô hình","先按量使用，再按规模优化":"Trả theo mức sử dụng","查看实时价格与新人优惠 →":"Xem giá và ưu đãi →","3 步开启你的第一个 AI API":"3 bước bắt đầu API","立即注册 · 查看新人福利 →":"Đăng ký · Xem ưu đãi →","常见问题":"Câu hỏi thường gặp","选对模型，从第一个 Key 开始":"Bắt đầu với một API key","注册并查看新人福利 →":"Đăng ký và xem ưu đãi →","通过专属渠道注册":"Đăng ký qua liên kết","选择模型并开通":"Chọn mô hình và kích hoạt","获取 Key，开始调用":"Lấy key và bắt đầu"},"th":{"AI 编程工具":"เครื่องมือเขียนโค้ด AI","智能选型":"เลือกโมเดล","模型":"โมเดล","价格":"ราคา","开发者":"นักพัฒนา","获取 API Key":"รับ API Key","新用户福利 · 合作平台注册首充优惠":"ข้อเสนอผู้ใช้ใหม่จากพาร์ทเนอร์","查看活动 →":"ดูข้อเสนอ →","一个 API，调用":"API เดียวสำหรับ","全球主流 AI 模型":"โมเดล AI ชั้นนำทั่วโลก","GPT、Claude、Gemini、DeepSeek、Qwen，一站式选模型、统一接入。先找到适合你的模型，再去合作平台开通 API。":"เปรียบเทียบ GPT, Claude, Gemini, DeepSeek และ Qwen แล้วเริ่มใช้ API ผ่านพาร์ทเนอร์","领取新人优惠 · 获取 API Key →":"รับสิทธิ์ผู้ใช้ใหม่ · รับ API Key →","30 秒找到合适模型":"เลือกโมเดลใน 30 วินาที","为 Codex、Claude Code、Cursor 用户准备":"สำหรับผู้ใช้ Codex, Claude Code และ Cursor","使用 AI 编程工具更高效地构建应用。先了解各工具的第三方 API 配置方式，再选择合适的模型入口。":"ตรวจสอบการตั้งค่า API ภายนอกก่อนเลือกบริการ","面向代码仓库的编程智能体。可在配置中管理模型提供商；第三方端点的具体支持需单独验证。":"เอเจนต์เขียนโค้ด ตั้งค่าผู้ให้บริการโมเดลได้ แต่ต้องตรวจสอบความเข้ากันได้","适合终端编程、代码理解与工程自动化。官方支持 LLM 网关配置，具体服务必须匹配 Anthropic API 格式。":"เครื่องมือเขียนโค้ดบนเทอร์มินัล รองรับเกตเวย์ที่เข้ากันได้กับ Anthropic API","AI 代码编辑器，可自带部分提供商 API Key。特殊功能可能仍使用 Cursor 内置模型，第三方兼容性以实际验证为准。":"ตัวแก้ไขโค้ด AI ใช้ API Key ส่วนตัวได้เฉพาะบางฟีเจอร์","配置文档 ↗":"คู่มือการตั้งค่า ↗","查看 API 方案 →":"ดูตัวเลือก API →","兼容提示：JXZNE AI 与上述工具品牌无隶属或官方合作关系。Ofox 的具体 API 协议、模型支持及第三方工具兼容性请在付费前核实。购买 Ofox API 额度不等于购买 Codex、Claude Code 或 Cursor 的官方订阅。":"JXZNE AI ไม่ได้เป็นพันธมิตรอย่างเป็นทางการกับแบรนด์เหล่านี้ โปรดตรวจสอบความเข้ากันได้ก่อนชำระเงิน เครดิต API ไม่รวมสมาชิกเครื่องมือ","不知道选哪个模型？":"ไม่รู้จะเลือกโมเดลไหน?","选择你的主要用途，我们给你一份入门选型建议。无需注册就能先了解。":"เลือกงานของคุณเพื่อรับคำแนะนำฟรี","你最常用 AI 做什么？":"คุณใช้ AI ทำอะไร?","编程 / Agent":"เขียนโค้ด / Agent","写作 / 办公":"เขียน / ทำงาน","复杂推理":"เหตุผลขั้นสูง","高性价比":"ประหยัดค่าใช้จ่าย","编程与 Agent":"โค้ดและ Agent","优先比较 GPT 与 Claude 系列，关注代码能力、工具调用、延迟和实际单价。复杂任务也可以测试其他模型。":"เปรียบเทียบ GPT และ Claude ด้านคุณภาพโค้ด เครื่องมือ ความเร็ว และราคา","建议对比：GPT · Claude":"แนะนำ: GPT · Claude","按推荐开始使用 →":"เริ่มใช้งาน →","最终模型支持与价格以合作平台为准":"โมเดลและราคาขึ้นอยู่กับผู้ให้บริการ","一个入口，按场景选模型":"เลือกโมเดลตามการใช้งาน","先按量使用，再按规模优化":"จ่ายตามการใช้งาน","查看实时价格与新人优惠 →":"ดูราคาและข้อเสนอ →","3 步开启你的第一个 AI API":"เริ่มใช้ API ใน 3 ขั้นตอน","立即注册 · 查看新人福利 →":"สมัครและดูข้อเสนอ →","常见问题":"คำถามที่พบบ่อย","选对模型，从第一个 Key 开始":"เริ่มต้นด้วย API Key เดียว","注册并查看新人福利 →":"สมัครและดูสิทธิพิเศษ →","通过专属渠道注册":"สมัครผ่านลิงก์","选择模型并开通":"เลือกโมเดลและเปิดใช้","获取 Key，开始调用":"รับ Key และเริ่มทำงาน"}};
Object.assign(i18n.en, {"开发者：比较多模型 API 费用 →":"Developers: compare multi-model API cost →","Ofox 首充赠 $3 · 获取 Key":"Ofox $3 first top-up · Get a key","$3 是 Ofox 对推荐渠道新用户首次充值的赠额，由 Ofox 承担，不从推荐佣金扣除，本站不支付。是否符合条件以":"The extra $3 on a referred user’s first top-up is paid by Ofox, not deducted from commission, and not paid by this site. Eligibility is on","Ofox Partner 页面":"the Ofox Partner page","为准（查阅于 2027-01-01）。":", reviewed 2027-01-01.","官方 API、Ofox、OpenRouter 对照 →":"Official API vs Ofox vs OpenRouter →","English developer API →":"English developer API →","English setup guides →":"English setup guides →","聚合对比":"Compare aggregators","配置教程":"Setup guides","个人开发者":"Developers","AI 价格大全":"AI pricing","各国价格表":"Country prices","企业客户":"Enterprise","可用模型":"Available models","统一 API":"Unified API","在线调用":"API access","开发者可用":"For developers","按量计费":"Pay as you go","多模型切换":"Switch models","面向个人与团队":"Individuals and teams","应用开发、自动化":"App development and automation","文章、分析、长文档":"Writing, analysis and documents","数学、规划、研究":"Math, planning and research","原型、批量调用":"Prototypes and bulk calls","写作与办公":"Writing and productivity","可以从 Claude、GPT、Qwen 系列开始，结合中文表达、长文档能力、输出质量与成本进行试用。":"Try Claude, GPT and Qwen for writing, document quality and cost.","建议对比：Claude · GPT · Qwen":"Compare: Claude · GPT · Qwen","复杂推理":"Complex reasoning","从 GPT、DeepSeek 等推理模型开始，使用自己的真实任务对比正确率、响应速度与调用成本。":"Compare GPT and DeepSeek on accuracy, latency and cost using your own tasks.","建议对比：GPT · DeepSeek":"Compare: GPT · DeepSeek","成本优先":"Cost first","从 Gemini Flash、Qwen、DeepSeek 等系列筛选，先查看实时输入/输出价格及速率限制，再做小样本测试。":"Compare Gemini Flash, Qwen and DeepSeek for current input/output cost and rate limits.","建议对比：Gemini · Qwen · DeepSeek":"Compare: Gemini · Qwen · DeepSeek","不用分别维护多个厂商账号。根据速度、能力和成本快速切换。":"Choose between providers based on capability, speed and cost.","通用推理、编程、Agent 与多模态任务。":"General reasoning, coding, agents and multimodal tasks.","长文本、代码、复杂推理与企业工作流。":"Long documents, code, reasoning and enterprise workflows.","高性价比、多模态和长上下文任务。":"Efficient multimodal and long-context workloads.","推理与代码场景中的高性价比选择。":"Cost-conscious reasoning and coding.","中文、多语言、Agent 和企业应用。":"Multilingual workflows, agents and enterprise apps.","统一账户持续扩展更多文字、图像和视频模型。":"Explore more text, image and video models.","改一个 Base URL，就能开始":"Change one Base URL to get started","兼容常见 OpenAI SDK 使用方式。已有 AI 应用通常只需替换接口地址和模型名。":"Use a familiar OpenAI-compatible SDK pattern by changing your API endpoint and model.","一个 Key 管理多模型":"One key for multiple models","适合 SaaS、Agent、代码工具和自动化":"For SaaS, agents, coding and automation","按需选择更快或更便宜的模型":"Choose speed or savings","无需在前端暴露上游密钥":"Keep upstream API keys off the frontend","快速接入":"Quick setup","替换 Base URL":"Replace Base URL","选择模型并调用":"Choose a model and call the API","开始使用":"Get started","第一阶段由上游平台负责模型供应和计费，JXZNE AI 专注于获客、选型和服务。":"Our partner provides the models and handles billing; JXZNE AI helps users find the right fit.","适合个人开发者、小团队和 AI 产品试运行。":"For individual developers, small teams and early AI products.","按模型实际用量":"Pay for actual usage","无需购买多家模型套餐":"No need for multiple provider subscriptions","跳转到 Ofox 合作平台，查看新用户活动并创建账户。":"Visit Ofox, see available new-user offers and create an account.","查看模型可用情况、最新价格及账户充值说明。":"Review available models, up-to-date rates and top-up terms.","复制 API Key，在服务端安全保存，按官方文档接入。":"Copy your API key, store it securely on your server and follow the docs.","说明：JXZNE AI 是独立的模型选型和推广入口。注册、计费、服务条款及优惠由第三方合作平台提供，优惠可能变化。":"JXZNE AI is an independent referral site. The partner handles sign-up, billing and offers, which may change.","JXZNE AI 是什么？":"What is JXZNE AI?","新用户福利如何领取？":"How do I claim the welcome offer?","JXZNE AI 会直接向我收费吗？":"Does JXZNE AI charge me directly?","现在就能调用模型吗？":"Can I start using the API now?","为什么不直接在网页里保存 API Key？":"Why not enter my API key on this website?","从一个 Key 开始，先验证产品，再逐步扩大调用规模。":"Start with one key, validate your app and scale usage as needed.","联系":"Contact"});
Object.assign(i18n.en, {
  "401 / 404 / 429 怎么查": "Fix 401 / 404 / 429",
  "按官方标价测算月费": "Estimate monthly cost from list prices",
  "Codex 第三方 API →": "Codex third-party API →",
  "Claude Code 第三方 API →": "Claude Code third-party API →",
  "Claude Code 第三方 API": "Claude Code third-party API",
  "Codex 第三方 API": "Codex third-party API",
  "编程 Agent 月费测算": "Coding-agent monthly cost",
  "获取 Ofox API Key": "Get an Ofox API key",
  "查看 Ofox 模型目录": "View the Ofox model catalog",
  "查看接入实测": "Read the integration case",
  "查看接入实测 →": "Integration case →",
  "复制示例": "Copy sample",
  "菜单": "Menu",
  "本站是 Ofox 联盟推广站，通过链接注册可能获得佣金": "This site is an Ofox affiliate site. Signing up through the link may earn a commission.",
  "推广链接，通过它注册或消费可能获得佣金": "Affiliate link. Signing up or spending through it may earn a commission.",
  "示例里的 model 是 openai/gpt-6.2-sol，与 tokenhubs.dev 首页默认模型一致。本仓库 Ofox 公开目录（2026-12-24）包含这个 id。官方文本单价已直接对照各厂商官方定价页核对，核对日期与": "The sample model id is openai/gpt-6.2-sol, the same default example as the tokenhubs.dev homepage. This repo’s Ofox public catalog snapshot, fetched 2026-12-24, includes that id. Official text rates were checked directly on each provider’s pricing page; check dates match the",
  "开发者页": "developer page",
  " 一致：GPT-6.2 Sol 为 2027-01-01，最近一次官方价格核对为 2027-01-01。订阅价格数据最近采集：2027-01-01；各条记录保留原始观测日期。这只是请求格式，不是一次已记录的调用。详见": ": GPT-6.2 Sol checked 2027-01-01; the latest official price check is 2027-01-01. Subscription price data last collected 2027-01-01; each row keeps its original observation date. This is the request shape, not a recorded call. See the",
  "2026-11-26 的记录": "2026-11-26 record",
  "。那次是另外三个 id 各一次 HTTP 200，不能当成这个示例已测过，也不是持续可用性或客户端兼容。": ". That pass is three HTTP 200 responses for other ids. It is not a test of this sample, and it is not sustained uptime or client compatibility.",
  "同一团队：tokenhubs.dev 计算器": "Same team: tokenhubs.dev calculator",
  "推广说明：": "Affiliate disclosure:",
  "重点比较 ChatGPT、Claude、Gemini、Grok、Perplexity、Kimi 等十大产品的国家、套餐、购买渠道和历史报价。订阅价格数据最近采集：2027-01-01；各条记录保留原始观测日期。": "Compare ChatGPT, Claude, Gemini, Grok, Perplexity, Kimi and other leading products by country, plan, channel and historical quotes. Subscription price data last collected 2027-01-01; each row keeps its original observation date.",
  "目前不会。国际多模型 API 的账户和收费在 Ofox。中国内地的发票、人民币账单和百炼（千问）在阿里云中国站。": "Not at this stage. International multi-model API accounts and billing are on Ofox. Mainland China invoices, RMB bills and Bailian (Qwen) are on Alibaba Cloud China.",
  "按钮打开 DeepSeek 官方平台的 API Key 页面。官方文档把 “API key” 指到这个地址（查阅于 2026-12-09）。": "This button opens the API key page on DeepSeek’s official platform. Official docs point “API key” to this address (checked 2026-12-09).",
  "JXZNE AI 是独立运营网站，并非 Ofox、阿里云或本页所涉产品的官方网站。通过本站 Ofox 或阿里云云大使链接注册或消费，本站可能获得佣金。价格、优惠与兼容性以服务商当期页面为准，仅供参考。": "JXZNE AI is an independent site, not Ofox, Alibaba Cloud, or the official site of the products mentioned. Eligible signups or spend through our Ofox or Aliyun Cloud Ambassador (阿里云云大使) links may earn us a commission. Prices, offers, and compatibility follow the provider’s current page and are for reference only."
});
Object.assign(i18n["zh-TW"], {
  "获取 Ofox API Key": "取得 Ofox API Key",
  "查看 Ofox 模型目录": "查看 Ofox 模型目錄",
  "查看接入实测": "查看接入實測",
  "查看接入实测 →": "查看接入實測 →",
  "复制示例": "複製範例",
  "菜单": "選單",
  "本站是 Ofox 联盟推广站，通过链接注册可能获得佣金": "本站是 Ofox 聯盟推廣站，透過連結註冊可能獲得佣金",
  "推广链接，通过它注册或消费可能获得佣金": "推廣連結，透過它註冊或消費可能獲得佣金",
  "示例里的 model 是 openai/gpt-6.2-sol，与 tokenhubs.dev 首页默认模型一致。本仓库 Ofox 公开目录（2026-12-24）包含这个 id。官方文本单价已直接对照各厂商官方定价页核对，核对日期与": "示例裡的 model 是 openai/gpt-6.2-sol，與 tokenhubs.dev 首頁預設模型一致。本倉庫 Ofox 公開目錄（2026-12-24）包含這個 id。官方文本單價已直接對照各廠商官方定價頁核對，核對日期與",
  "开发者页": "開發者頁",
  " 一致：GPT-6.2 Sol 为 2027-01-01，最近一次官方价格核对为 2027-01-01。订阅价格数据最近采集：2027-01-01；各条记录保留原始观测日期。这只是请求格式，不是一次已记录的调用。详见": " 一致：GPT-6.2 Sol 為 2027-01-01，最近一次官方價格核對為 2027-01-01。訂閱價格數據最近採集：2027-01-01；各條記錄保留原始觀測日期。這只是請求格式，不是一次已記錄的呼叫。詳見",
  "2026-11-26 的记录": "2026-11-26 的記錄",
  "。那次是另外三个 id 各一次 HTTP 200，不能当成这个示例已测过，也不是持续可用性或客户端兼容。": "。那次是另外三個 id 各一次 HTTP 200，不能當成這個示例已測過，也不是持續可用性或用戶端相容。",
  "同一团队：tokenhubs.dev 计算器": "同一團隊：tokenhubs.dev 計算器",
  "推广说明：": "推廣說明：",
  "重点比较 ChatGPT、Claude、Gemini、Grok、Perplexity、Kimi 等十大产品的国家、套餐、购买渠道和历史报价。订阅价格数据最近采集：2027-01-01；各条记录保留原始观测日期。": "重點比較 ChatGPT、Claude、Gemini、Grok、Perplexity、Kimi 等十大產品的國家、套餐、購買渠道和歷史報價。訂閱價格數據最近採集：2027-01-01；各條記錄保留原始觀測日期。",
  "目前不会。国际多模型 API 的账户和收费在 Ofox。中国内地的发票、人民币账单和百炼（千问）在阿里云中国站。": "目前不會。國際多模型 API 的帳戶和收費在 Ofox。中國內地的發票、人民幣帳單和百煉（千問）在阿里雲中國站。",
  "按钮打开 DeepSeek 官方平台的 API Key 页面。官方文档把 “API key” 指到这个地址（查阅于 2026-12-09）。": "按鈕打開 DeepSeek 官方平台的 API Key 頁面。官方文件把 “API key” 指到這個地址（查閱於 2026-12-09）。",
  "JXZNE AI 是独立运营网站，并非 Ofox、阿里云或本页所涉产品的官方网站。通过本站 Ofox 或阿里云云大使链接注册或消费，本站可能获得佣金。价格、优惠与兼容性以服务商当期页面为准，仅供参考。": "JXZNE AI 是獨立運營網站，並非 Ofox、阿里雲或本頁所涉產品的官方網站。透過本站 Ofox 或阿里雲雲大使連結註冊或消費，本站可能獲得佣金。價格、優惠與相容性以服務商當期頁面為準，僅供參考。"
});
["ja", "ko", "vi", "th"].forEach((locale) => Object.assign(i18n[locale], {
  "获取 Ofox API Key": "Get an Ofox API key",
  "查看 Ofox 模型目录": "View the Ofox model catalog",
  "查看接入实测": "Read the integration case",
  "查看接入实测 →": "Integration case →",
  "复制示例": "Copy sample",
  "菜单": "Menu",
  "本站是 Ofox 联盟推广站，通过链接注册可能获得佣金": "This site is an Ofox affiliate site. Signing up through the link may earn a commission."
}));
Object.assign(i18n.ja, {
  "推广说明：": "アフィリエイト開示：",
  "推广链接，通过它注册或消费可能获得佣金": "アフィリエイトリンクです。登録や利用により手数料を得る場合があります。",
  "JXZNE AI 是独立运营网站，并非 Ofox、阿里云或本页所涉产品的官方网站。通过本站 Ofox 或阿里云云大使链接注册或消费，本站可能获得佣金。价格、优惠与兼容性以服务商当期页面为准，仅供参考。": "JXZNE AI は独立運営のサイトであり、Ofox、Alibaba Cloud、または本ページの製品の公式サイトではありません。本サイトの Ofox または Aliyun Cloud Ambassador（阿里云云大使）リンク経由の登録や利用により、当サイトが手数料を得る場合があります。価格、特典、互換性は各事業者の最新ページが基準であり、参考情報です。"
});
Object.assign(i18n.ko, {
  "推广说明：": "제휴 고지:",
  "推广链接，通过它注册或消费可能获得佣金": "제휴 링크입니다. 가입하거나 이용하면 수수료를 받을 수 있습니다.",
  "JXZNE AI 是独立运营网站，并非 Ofox、阿里云或本页所涉产品的官方网站。通过本站 Ofox 或阿里云云大使链接注册或消费，本站可能获得佣金。价格、优惠与兼容性以服务商当期页面为准，仅供参考。": "JXZNE AI는 독립 운영 사이트이며 Ofox, Alibaba Cloud 또는 이 페이지 제품의 공식 사이트가 아닙니다. 본 사이트의 Ofox 또는 Aliyun Cloud Ambassador(阿里云云大使) 링크로 가입하거나 이용하면 수수료를 받을 수 있습니다. 가격, 혜택, 호환성은 제공사의 현재 페이지를 따르며 참고용입니다."
});
Object.assign(i18n.vi, {
  "推广说明：": "Công bố liên kết:",
  "推广链接，通过它注册或消费可能获得佣金": "Liên kết tiếp thị. Đăng ký hoặc chi tiêu qua đó có thể mang lại hoa hồng.",
  "JXZNE AI 是独立运营网站，并非 Ofox、阿里云或本页所涉产品的官方网站。通过本站 Ofox 或阿里云云大使链接注册或消费，本站可能获得佣金。价格、优惠与兼容性以服务商当期页面为准，仅供参考。": "JXZNE AI là trang độc lập, không phải trang chính thức của Ofox, Alibaba Cloud hay sản phẩm trên trang này. Đăng ký hoặc chi tiêu qua liên kết Ofox hoặc Aliyun Cloud Ambassador (阿里云云大使) có thể mang lại hoa hồng cho trang. Giá, ưu đãi và khả năng tương thích theo trang hiện tại của nhà cung cấp và chỉ mang tính tham khảo."
});
Object.assign(i18n.th, {
  "推广说明：": "การเปิดเผยพันธมิตร:",
  "推广链接，通过它注册或消费可能获得佣金": "ลิงก์พันธมิตร การสมัครหรือใช้จ่ายผ่านลิงก์นี้อาจทำให้ได้รับค่าคอมมิชชัน",
  "JXZNE AI 是独立运营网站，并非 Ofox、阿里云或本页所涉产品的官方网站。通过本站 Ofox 或阿里云云大使链接注册或消费，本站可能获得佣金。价格、优惠与兼容性以服务商当期页面为准，仅供参考。": "JXZNE AI เป็นเว็บไซต์อิสระ ไม่ใช่เว็บไซต์ทางการของ Ofox, Alibaba Cloud หรือผลิตภัณฑ์ในหน้านี้ การสมัครหรือใช้จ่ายผ่านลิงก์ Ofox หรือ Aliyun Cloud Ambassador (阿里云云大使) อาจทำให้เว็บไซต์ได้รับค่าคอมมิชชัน ราคา ข้อเสนอ และความเข้ากันได้ให้ยึดหน้าปัจจุบันของผู้ให้บริการ และใช้เพื่ออ้างอิงเท่านั้น"
});
const originalNodes = [];
const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
while (walker.nextNode()) {
  const node = walker.currentNode;
  if (node.parentElement && !['SCRIPT','STYLE','CODE','PRE','OPTION'].includes(node.parentElement.tagName)) {
    const text = node.nodeValue.trim();
    if (text) originalNodes.push([node,text]);
  }
}
const recommendationDefaults = Object.fromEntries(Object.entries(recommendations).map(([key,values])=>[key,[...values]]));
const localeSelect = document.getElementById('site-lang');
const supportedLocales = ['zh-CN','zh-TW','en','ja','ko','vi','th'];
Object.assign(i18n.en, {
  "能否稳定调用，比订阅价更重要": "Reliable API calls matter more than the subscription price",
  "查看接入记录 →": "View access records →",
  "查看接入记录": "View access records",
  "比较 API 费用 →": "Compare API cost →",
  "JXZNE 是 AI API 导航与比价站，不是 API 服务商；API Key 由合作平台 Ofox 提供。": "JXZNE is an AI API directory and price-comparison site, not an API provider. API keys are issued by the partner platform Ofox.",
  "100+ 可用模型 · 1 个统一 API · 24/7 在线调用 · 面向全球开发者": "100+ models · 1 unified API · 24/7 access · for developers worldwide",
  "示例 model 是 openai/gpt-6.2-sol，与 tokenhubs.dev 首页默认模型一致，本仓库 Ofox 公开目录（2026-12-24）包含这个 id。官方文本单价核对日期与": "The sample model id is openai/gpt-6.2-sol, the same default example as the tokenhubs.dev homepage. This repo’s Ofox public catalog snapshot, fetched 2026-12-24, includes that id. Official price-check dates match the",
  "开发者页": "developer page",
  "一致。这只是请求格式，不是一次已记录的调用；详见": ". This is the request shape, not a recorded call. See the",
  "改一个 Base URL，就能开始": "Change one base URL to get started",
  "选好模型、看实时价格，再用一个 OpenAI 兼容的 Base URL 发出第一次请求。兼容常见 OpenAI SDK 使用方式。已有 AI 应用通常只需替换接口地址和模型名。": "Pick a model, check the live price, then send a request with one OpenAI-compatible base URL. Existing apps usually only need a new endpoint and model name.",
  "通过专属渠道注册并获取 API Key": "Register and get an API key",
  "跳转到 Ofox 合作平台，查看新用户活动并创建账户。": "Open the Ofox partner platform, review the new-user offer, and create an account.",
  "替换 Base URL，选择模型并开通": "Replace the base URL and choose a model",
  "查看模型可用情况、最新价格及账户充值说明。": "Check model availability, current rates, and top-up notes.",
  "获取 Key，开始调用": "Store the key and send a request",
  "复制 API Key，在服务端安全保存，按官方文档接入。": "Copy the API key, keep it on your server, and follow the docs.",
  "查看快速开始 →": "Quickstart →",
  "选择你的主要用途，我们给你一份入门选型建议。无需注册就能先了解。不用分别维护多个厂商账号。根据速度、能力和成本快速切换。": "Choose a use case for a starting recommendation. You do not need a separate account for every lab.",
  "有自己的 AI 工具？考虑加入多模型 Provider": "Building your own AI tool?",
  "面向已拥有活跃用户的开发者、开源工具和 Agent 团队：从可选的 Base URL 预设，到需官方批准的 OAuth Beta，了解真实接入和渠道归因规则。": "For teams that already have users: optional base URL presets, partner OAuth in beta, and channel attribution rules.",
  "开发者集成与 OAuth 规则 →": "Developer integration →",
  "分析真实渠道佣金 →": "Review channel commission →",
  "适合个人开发者、小团队和 AI 产品试运行。第一阶段由上游平台负责模型供应和计费，JXZNE AI 专注于获客、选型和服务。": "For individual developers, small teams and early AI products. The partner supplies the models and handles billing.",
  "十大 AI 产品全球套餐与国家价格": "Chat-plan prices, kept separate from API rates",
  "各国价格表 →": "Country prices →",
  "模型单价之外，还要比较折扣、返还、稳定性、数据合规和企业支持。完整测算、采购对比和需求清单在企业采购页。": "Compare more than unit price. Full estimates and procurement notes are on the enterprise page.",
  "企业成本计算器 →": "Enterprise cost estimates →",
  "采购前核验清单": "Checks before purchase",
  "生成采购需求说明 →": "Build a procurement brief →",
  "每月使用 $1,000+ API？先比较，再采购": "Teams over $1,000 a month should price the API bill first",
  "接入前先看这几条。价格、优惠与兼容性以服务商当期页面为准。": "Prices, offers, and compatibility follow the provider’s current page.",
  "按问题查找": "Browse by question",
  "各国价格表": "Country prices",
  "新用户福利 · 合作平台注册首充优惠": "New-user offer · partner first top-up"
});
Object.assign(i18n["zh-TW"], {
  "能否稳定调用，比订阅价更重要": "能否穩定呼叫，比訂閱價更重要",
  "查看接入记录 →": "查看接入記錄 →",
  "查看接入记录": "查看接入記錄",
  "比较 API 费用 →": "比較 API 費用 →",
  "JXZNE 是 AI API 导航与比价站，不是 API 服务商；API Key 由合作平台 Ofox 提供。": "JXZNE 是 AI API 導航與比價站，不是 API 服務商；API Key 由合作平台 Ofox 提供。",
  "100+ 可用模型 · 1 个统一 API · 24/7 在线调用 · 面向全球开发者": "100+ 可用模型 · 1 個統一 API · 24/7 在線呼叫 · 面向全球開發者",
  "改一个 Base URL，就能开始": "改一個 Base URL，就能開始",
  "查看快速开始 →": "查看快速開始 →",
  "生成采购需求说明 →": "生成採購需求說明 →",
  "每月使用 $1,000+ API？先比较，再采购": "每月使用 $1,000+ API？先比較，再採購",
  "新用户福利 · 合作平台注册首充优惠": "新用戶福利 · 合作平台首次儲值優惠"
});
["ja", "ko", "vi", "th"].forEach((locale) => Object.assign(i18n[locale], {
  "能否稳定调用，比订阅价更重要": "Reliable API calls matter more than the subscription price",
  "查看接入记录 →": "View access records →",
  "查看接入记录": "View access records",
  "比较 API 费用 →": "Compare API cost →",
  "JXZNE 是 AI API 导航与比价站，不是 API 服务商；API Key 由合作平台 Ofox 提供。": "JXZNE is an AI API directory and price-comparison site, not an API provider. API keys are issued by the partner platform Ofox.",
  "查看快速开始 →": "Quickstart →"
}));
function getPreferredLocale() {
  let stored;
  try { stored = localStorage.getItem('jxzne-locale'); } catch (_) {}
  if (supportedLocales.includes(stored)) return stored;
  const browser = navigator.languages?.[0] || navigator.language || 'en';
  const language = browser.toLowerCase();
  if (language.startsWith('zh')) return /tw|hk|mo|hant/.test(language) ? 'zh-TW' : 'zh-CN';
  return supportedLocales.find((item) => item === language.split('-')[0]) || 'en';
}
function translate(text,locale) { return locale === 'zh-CN' ? text : (i18n[locale]?.[text] || i18n.en[text] || text); }
function applyLocale(locale) {
  document.documentElement.lang = locale;
  if (localeSelect) localeSelect.value = locale;
  document.title = locale === 'zh-CN' ? 'JXZNE AI | 一个入口使用全球主流 AI 模型' : 'JXZNE AI | One API for leading AI models';
  for (const [node,origin] of originalNodes) {
    const prefix = node.nodeValue.match(/^\s*/)[0];
    const suffix = node.nodeValue.match(/\s*$/)[0];
    node.nodeValue = prefix + translate(origin, locale) + suffix;
  }
  document.querySelectorAll('.usecase').forEach(button => {
    if (button.classList.contains('active')) button.click();
  });
}
const localeParams = new URLSearchParams(location.search);
if (localeParams.get('lang') === 'zh') {
  try { localStorage.setItem('jxzne-locale', 'zh-CN'); } catch (_) {}
}
if (localeSelect) {
  localeSelect.addEventListener('change', () => {
    const value = localeSelect.value;
    try { localStorage.setItem('jxzne-locale', value); } catch (_) {}
    if (value === 'en') {
      location.assign('en/');
      return;
    }
    applyLocale(value);
  });
}
const preferredLocale = localeParams.get('lang') === 'zh' ? 'zh-CN' : getPreferredLocale();
// No automatic redirect to /en/. The nav language switch is the English entry,
// so crawlers and visitors always see the Chinese page at /.
const initialLocale = preferredLocale === 'en' ? 'zh-CN' : preferredLocale;
applyLocale(initialLocale);
