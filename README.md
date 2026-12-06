# PR Lab

这是一个用于验证 AI Native Development Workflow 的最小项目。以 `add(a, b)` 为例，验证代码修改、本地单元测试和 GitHub Actions CI 的流程。

## 运行测试

准备 Node.js 24 和 pnpm 10.29.1。项目没有第三方依赖，可以直接运行全部测试。

```sh
pnpm test
```

测试使用 Node.js 原生的 `node:test`。GitHub Actions 会在每次 push 和 pull request 时运行同一条命令。
