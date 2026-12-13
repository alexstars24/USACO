// Official input numbers describe the archived contest, not the workbook's own tests.
// Each key is the cpid used by sourceURL in model.js.
const general='无额外限制|No extra restriction';
export const scoring={
  1467:[['2–4','a = b = 0'],['5–7','a = 1, b = 0'],['8–12',general]],
  1468:[['2–4','n ≤ 100'],['5–7','n ≤ 1,000'],['8–10','n ≤ 100,000'],['11–13',general]],
  1469:[['2–3','n ≤ 100'],['4–9',general]],
  1563:[['4–5','k = 0'],['6–7','n ≤ 10'],['8–9','所有 n 之和 ≤ 1,000|Total n ≤ 1,000'],['10–11',general]],
  1564:[['3–4','n ≤ 8, k ≤ 10,000'],['5–6','所有操作的 x 相同|The same x in every move'],['7–8','n ≤ 16, k ≤ 10,000'],['9–12',general]],
  1565:[['3','n = 1'],['4–5','n = 2'],['6–8','n ≤ 15, q ≤ 100；每个 x ≤ 10,000|n ≤ 15, q ≤ 100, every x ≤ 10,000'],['9–10','n ≤ 15'],['11–15',general]],
  1446:[['2','所有蛋糕一样大|All cakes have equal size'],['3–4','n ≤ 10'],['5–7','n ≤ 5,000'],['8–11',general]],
  1447:[['2–3','n, k ≤ 16'],['4–5','每条规定都要求 t = 1|Every rule has t = 1'],['6–9','n, k ≤ 1,000'],['10–15',general]],
  1448:[['4–5','n ≤ 10'],['6–7','n ≤ 40'],['8–15',general]],
  1542:[['4–5','t ≤ 100'],['6–7','t ≤ 5,000'],['8–11','只有第一类询问|Type 1 queries only'],['12–15','只有第二类询问|Type 2 queries only'],['16–17',general]],
  1543:[['4','每条等式都有 x = y|Every equation has x = y'],['5–7','每条等式中 x 与 y 相差 1|In every equation, x and y differ by 1'],['8–10','每条等式中 x 与 y 相差至多 1|In every equation, x and y differ by at most 1'],['11–13',general]],
  1544:[['4–5','n ≤ 8'],['6–8','k ≤ 8，所有 n 之和 ≤ 10,000|k ≤ 8 and total n ≤ 10,000'],['9–15',general]]
};
