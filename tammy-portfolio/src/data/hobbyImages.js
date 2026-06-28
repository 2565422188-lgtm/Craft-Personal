/*
 * hobbyImages — 存储兴趣爱好图片文件名列表
 * 图片存放在 public/hobbies/ 目录下，构建时自动复制到 dist
 *
 * 如需增减图片：
 *   在数组中添加或移除文件名即可
 *
 * 如需替换图片：
 *   将同名新文件放入 public/hobbies/ 覆盖即可
 */

/* 自动扫描 public/hobbies/ 下所有 jpg 文件 */
const imageFiles = [
  '0d7ad7ec207a640ebfad4c7cf14b08c2',
  '105071488d39e6c2995e05261d6a82b8',
  '12ec9834b22d1dba8553e94db7e1566d',
  '1357be79e7d2e0b3f257f6e88e109027',
  '5886091f79a0d013289c1553ad6ab0b9',
  '5b16a419d740b2401af7d69258516071',
  '6699d1e13d278bbf3573494012f89ec9',
  '7ae8bc24ab5915b0fb177ba2afb834a1',
  '943611e52a4753d10272eb940937d184',
  '96bbe776c2df56ca7f720415bd88c80f',
  'a511eb492ce23b09d335f9c9d790b9ba',
  'a84fb07069fbd9114e4bb46218d91ea6',
  'c5ca4fe6d87cb37b9d5d8d0d0a49e9fd',
  'e3a7910f4ba780d772bc3d586cb855c3',
  'eb550e3f7da72c280215827e53d0b2fa',
]

/* 生成完整的图片 URL 列表 */
function getImageUrls() {
  return imageFiles.map((name) => `/hobbies/${name}.jpg`)
}

export const hobbyImageUrls = getImageUrls()

/* 兴趣爱好标签列表 — 显示在图片下方 */
export const hobbyLabels = [
  { name: '足球', emoji: '⚽' },
  { name: '徒步', emoji: '🥾' },
  { name: '骑行', emoji: '🚴' },
  { name: '普拉提', emoji: '🧘' },
  { name: '攀岩', emoji: '🧗' },
]

/* 图片展位样式 — 错落有致的网格分布（col-span 列宽占位） */
/* 4 列网格，总共 15 张图片 */
/* 图片展位样式 — 4 列网格，每行总和 = 4，形成错落有致效果 */
export const imageSpans = [
  { col: 2, row: 1 },  // 0  宽幅
  { col: 1, row: 1 },  // 1
  { col: 1, row: 1 },  // 2
  { col: 1, row: 1 },  // 3
  { col: 2, row: 1 },  // 4  宽幅
  { col: 1, row: 1 },  // 5
  { col: 1, row: 1 },  // 6
  { col: 1, row: 1 },  // 7
  { col: 2, row: 1 },  // 8  宽幅
  { col: 1, row: 1 },  // 9
  { col: 1, row: 1 },  // 10
  { col: 1, row: 1 },  // 11
  { col: 1, row: 1 },  // 12
  { col: 2, row: 1 },  // 13  宽幅
  { col: 1, row: 1 },  // 14
]
/* 4 列网格布局示意：
 * row1: [宽][窄][窄]         (2+1+1 = 4)
 * row2: [窄][宽][窄]         (1+2+1 = 4)
 * row3: [窄][窄][宽]         (1+1+2 = 4)
 * row4: [窄][窄][窄][窄]     (1+1+1+1 = 4)
 * row5: [宽][窄]              (2+1 = 3, 末行不满)
 */
