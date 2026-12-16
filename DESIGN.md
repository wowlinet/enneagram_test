# Free Enneagram Test 设计规范

首页是全站的视觉基准。访客首先需要确认测试是否免费、需要多久、能看到什么。用温暖的纸色、松绿色文字、留白和自然题材插画建立安静的阅读环境。测试与报告优先保障专注和可读性。

## 实现入口

| 文件 | 维护内容 |
| --- | --- |
| [globals.css](src/app/globals.css) | 颜色变量、内页版心、表单、按钮、测试和结果布局 |
| [tailwind.config.ts](tailwind.config.ts) | 将 CSS 变量映射为工具类，如 text-ink、bg-sage、border-line |
| [home.module.css](src/app/home.module.css) | 首页、品牌、导航、页脚、九型网格和样例弹窗 |
| [Design.tsx](src/components/Design.tsx) | Brand、Start、PageIntro、SymbolArt、CoverArt 和类型色板 |
| [layout.tsx](src/app/layout.tsx) | Inter 字体、全站 Header、唯一的 main 和 Footer |
| [reflection.webp](public/reflection.webp) | 首页与信息页共用的 1536 × 1024 日落湖景插画 |

新增页面时优先组合共享组件。修改颜色从 CSS 变量开始，避免在单个页面维护另一份主题。

## 色彩

| CSS 变量 | 色值 | 用途 |
| --- | --- | --- |
| --paper | #FFFCF6 | 页面底色与表单 |
| --cream | #FFF8EC | 首屏、答题背景、成长建议 |
| --sand | #F5EDDE | 页脚 |
| --sage | #EDF3ED | 辅助操作、已选答案、优势、提示区 |
| --ink | #123F3C | 标题、品牌、深色专业版卡片、主按钮悬停 |
| --action | #11645A | 主按钮、图表、进度、选中边框 |
| --body | #465957 | 正文与说明文字 |
| --rust | #B54925 | 眉题、强调词和键盘焦点 |
| --line | #D9DFD5 | 面板和分隔线 |

白字搭配深松绿，浅色背景上用深色正文。人格色用于图形和低浓度底纹。选中、错误、完成状态同时使用文字或图标。色彩不表达某个类型更好或更差。

## 字体与层次

- 页面文案使用英文。标题用 Georgia，后备 Times New Roman 和通用衬线字体。品牌字重 700，其余大标题常规字重，字距 −0.035 至 −0.052 em。
- 首页主标题桌面 62–102 px，移动端 40–72 px。内页标题 38–68 px，二级 27–36 px，三级 22–28 px。标题末尾可用一个陶土色斜体词。答题陈述用 26–46 px。
- 正文、按钮、元数据使用 Inter。正文 15–18 px，行高约 1.65。长文使用 17 px。眉题用 12 px 大写字母和 2 px 字距，配细线日出图标。
- 每页一个主标题。文章正文从二级标题开始。长文本左对齐，短说明、题目和结果摘要可以居中。

## 构图与响应式

- 首页和导航版心宽 86%，最大 1260 px。内页 shell 最大 1180 px，报告 1080 px，文章和政策 896 px，问卷 768 px。区块纵向留白 32–80 px，常规列间距 24 px。
- 首页日落插画占右侧约 70%，左侧柔和淡入奶油色。保留太阳、人物与水面倒影。信息页 PageIntro 使用较浅的横幅。答题页、报告页和文章详情不重复放置大幅插画。
- 930 px 及以下，版心改为 91%，导航折叠，九型卡片由九列改为三列。740 px 及以下，首页插画移至文案下方，内页横幅改为纯色居中。内容网格按可用空间收为单列。
- 首页导航高 82 px，手机 68 px。测试过程中右上角使用 Exit test。其余页面使用 Start free test。跨页锚点指向 /#types、/#how、/#reports、/#faq。

## 组件与交互

- 主操作使用松绿色胶囊。首页 Start 高 58 px，导航高 44 px。内页 pill 最低 44 px，次操作组合 pill quiet。不可用时设置 disabled。键盘焦点保留可见描边。
- panel 使用 20 px 圆角、1 px 细边框和 20–36 px 内边距。输入框圆角 12 px，标签始终可见。通过分隔线、留白和浅色差区分层级。
- 九型图形统一用 SymbolArt，索引为人格编号减一。图形与 palette 同序，始终配合类型编号或名称。文章优先使用专属封面，缺省时用 CoverArt。正文图标使用 Lucide。
- 交互反馈以约 200 ms 的颜色和轻微位移为主，尊重减少动态效果设置。弹窗支持 Escape 退出。表单提交前说明实际行为。
- 测试单题单选，使用[五档圆环](src/app/test/test.module.css)。从左至右按 1–5 分排列，陶土橙表示不同意、暖灰表示中立、松绿表示同意。两端圆环最大，中央最小。各档都有文字，按钮触控区至少 44 px。选中显示实色和勾号，300 ms 后自动前进。返回时保留选择，允许直接前进或改选。进度按已作答数量计算。结果页同时呈现雷达图及九项数值，每型满分 25 分。
- 免费报告说明主型、评分、动机、优势和成长方向。专业样例以关系、工作和练习说明额外价值。支付接入前清楚标示预览，避免虚构交易、用户评价或验证数据。

## 新增信息页示例

```tsx
import { PageIntro } from '@/components/Design'

export default function Guide() {
  return (
    <div className="editorial">
      <PageIntro label="The journal" title="Reading your" accent="scores">
        Learn how to compare your nine scores.
      </PageIntro>
      <div className="shell section-space">
        <section className="panel">
          <h2>Your closest match</h2>
        </section>
      </div>
    </div>
  )
}
```

## 发布前检查

1. 在 390 px、平板和桌面宽度检查溢出、标题断行、图表标签、菜单及插画裁切。
2. 用键盘验证导航、弹窗、表单、答题、返回与焦点。检查空结果、无效报告和 404。
3. 核对首页、答题页和报告的题数、免费权益、类型编号与图形。检查文章筛选、问卷生成及打印预览。
4. 执行 TypeScript、ESLint 与 git diff --check。打印稿隐藏站点导航、配置区和弹窗，保留题目与选项。
