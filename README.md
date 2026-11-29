# wxq-ce

嫦小娥分阶段阵容罗盘。

## Stack

- React `19.3.1`
- TanStack Router `1.170.46`
- Vite `8.4.0`
- TypeScript `7.0.2`

## Scripts

```bash
npm install
npm run dev
npm run typecheck
npm run build
```

## Routes

- `/phase/early`
- `/phase/mid`
- `/phase/late`

阶段、起手英雄与当前阵容都保存在 URL search 参数中：

```text
/phase/early?hero=苏烈&route=hailukong
```
