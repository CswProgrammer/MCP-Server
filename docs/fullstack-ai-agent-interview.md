# 全栈 AI Agent 面试题速查

面向 **全栈 + AI Agent** 岗位：LLM 应用、RAG、Tool/MCP、Agent 编排、流式 API 与工程化。要点式答案，便于检索与 MCP 引用。

---

## 一、LLM 基础

### 1. Token 是什么？和字符有什么区别？

- Token 是模型处理文本的最小单位，可能是字、词或子词（BPE 等）。
- 中文往往 1 字 ≈ 1~2 token；英文约 4 字符 ≈ 1 token（因模型而异）。
- 影响：**上下文窗口上限、计费、延迟**。

### 2. Temperature / Top-p 做什么？

- **Temperature**：越高越随机，越低越确定；创意写作用高，结构化输出用低。
- **Top-p（nucleus）**：从累积概率达 p 的 token 集合中采样，与 temperature 配合控制多样性。

### 3. 上下文窗口（Context Window）是什么？

模型单次能「看见」的最大 token 数（输入 + 输出）。超出需截断、摘要或 RAG 外挂知识。

### 4. 幻觉（Hallucination）如何缓解？

- RAG  grounding 到可信文档
- 降低 temperature、约束 JSON schema 输出
- 让模型引用来源、「不知道就说不知道」
- 人工审核关键链路（医疗、金融）

---

## 二、Prompt Engineering

### 5. System / User / Assistant 消息分工？

- **System**：角色、规则、输出格式（最高优先级说明）
- **User**：当前任务与输入
- **Assistant**：历史回复，多轮对话上下文

### 6. Few-shot 与 Zero-shot？

- **Zero-shot**：只给指令，不给示例
- **Few-shot**：在 prompt 里给 1~N 个输入输出示例，提升格式与风格一致性

### 7. Chain-of-Thought（CoT）是什么？

引导模型「先推理再结论」，复杂推理、数学题、多步决策更稳；可用 `Let's think step by step` 或分步 schema。

### 8. 结构化输出怎么做？

- JSON Mode / `response_format: json_schema`（OpenAI 等）
- Zod + AI SDK `generateObject` / tool parameters
- 失败时重试 + 校验 + 降级解析

---

## 三、RAG（检索增强生成）

### 9. RAG 流程是什么？

```
文档 → 切分 Chunk → Embedding → 向量库
用户问题 → Embedding → 检索 Top-K → 拼进 Prompt → LLM 生成
```

### 10. Chunk 策略怎么选？

- 按段落/标题/固定长度（512~1024 token 常见）
- 重叠（overlap）减少边界断句
- 代码/PDF 需按结构切（标题、页面）

### 11. Embedding 模型如何选？

- 通用：`text-embedding-3-small/large`、BGE、M3E 等
- 看维度、语言、成本、是否本地部署
- **查询与文档应同一 embedding 模型**

### 12. 向量数据库有哪些？怎么选？

Chroma（本地/Dev）、Pinecone、Weaviate、pgvector、Milvus 等。

选型看：规模、过滤/metadata、运维、Hybrid 搜索、成本。

### 13. RAG 检索不准怎么优化？

- 更好的 chunk / 元数据过滤
- Hybrid：向量 + BM25 关键词
- Re-ranker 二次排序
- 查询改写（HyDE、Multi-query）
- 评估集 + 命中率/答案质量指标

---

## 四、Agent 核心概念

### 14. Agent 和 Chain 的区别？

- **Chain**：固定流水线（A→B→C），路径 predetermined
- **Agent**：LLM 决定下一步（调工具、继续推理、结束），更灵活，也更难控

### 15. ReAct 模式是什么？

**Reason + Act** 交替：Thought → Action（工具）→ Observation → 循环，直到 Final Answer。

### 16. Tool / Function Calling 是什么？

模型输出结构化「要调用的函数名 + 参数」，应用执行后把结果塞回上下文，模型继续推理。

关键：**清晰的 tool description**、参数 schema、错误处理与超时。

### 17. Agent 常见失败模式？

- 无限循环调工具 → `maxSteps` / stop condition
- 调错工具或参数 → 更好描述 + 示例 + 校验
- 上下文爆炸 → 摘要、滑动窗口、只保留 tool result 摘要

---

## 五、MCP（Model Context Protocol）

### 18. MCP 是什么？解决什么问题？

Anthropic 推动的开放协议，让 AI 客户端（如 Cursor）以统一方式连接 **Tools / Resources / Prompts**。

解决：每个产品各自对接 API、重复造轮子。

### 19. MCP 三大能力？

| 能力 | 说明 |
|------|------|
| **Tools** | 模型可调用的函数（查库、搜文档） |
| **Resources** | 只读数据源（文件、URI 内容） |
| **Prompts** | 预置提示词模板（模拟面试等） |

### 20. MCP Server 与 Client 怎么通信？

常见 **stdio**（本地子进程）或 **HTTP/SSE**；JSON-RPC 风格消息交换。

### 21. 写一个 MCP Server 要注意什么？

- Tool 描述写清楚（模型靠 description 选工具）
- 输入 schema 严格（Zod）
- 错误返回可读 message
- 敏感操作加权限/只读限制

---

## 六、LangChain / LangGraph

### 22. LangChain 核心抽象？

PromptTemplate、Model、OutputParser、Retriever、Chain、Agent、Memory、Tool。

### 23. LangGraph 解决什么问题？

用**图（节点 + 边）**编排 Agent：分支、循环、人工审批（human-in-the-loop）、持久化状态。

适合：多 Agent、复杂工作流、可恢复执行。

### 24. State 在 LangGraph 里是什么？

共享状态对象（如 `messages`、`documents`），节点读写 state，Conditional Edge 决定下一节点。

### 25. Checkpoint 有什么用？

保存图执行中间状态，支持断点续跑、时间旅行调试、长任务恢复。

---

## 七、全栈工程（Agent 产品化）

### 26. 聊天 API 如何流式返回？

SSE 或 AI SDK `streamText` / `toUIMessageStream`；前端 `useChat` 消费增量 token。

注意：反向代理缓冲（nginx `X-Accel-Buffering: no`）、超时设置。

### 27. Agent 应用如何存会话？

- DB 存 `messages`（user/assistant/tool）
- `threadId` / `chatId` 关联用户
- 长对话做摘要或只保留最近 N 轮 + 系统 prompt

### 28. 如何做限流与配额？

- 用户级：日/小时消息数（查 DB `role=user` 计数）
- IP 级：Redis 滑动窗口
- Token 级：按模型 usage 统计成本

### 29. 多模型路由怎么做？

意图分类 → 简单问题用小模型，复杂推理/代码用大模型；或按 capability（tools、vision）选模型。

### 30. 如何观测 Agent 质量？

- LangSmith / Langfuse / 自建日志：trace、latency、token、tool 调用链
- 离线评估：golden dataset + LLM-as-judge
- 在线：用户反馈、 thumbs up/down

---

## 八、安全与合规

### 31. Prompt Injection 是什么？如何防？

用户输入诱导模型忽略 system 指令或泄露 prompt。

防护：指令层级隔离、输出过滤、工具权限最小化、敏感操作人工确认、不把机密放进 system。

### 32. Agent 调外部工具的安全边界？

- 白名单 URL / 路径
- 只读 DB 账号
- 参数校验、防 SQL 注入
- Secrets 走环境变量，不进 prompt

---

## 九、系统设计（Agent 场景）

### 33. 设计一个「文档问答 + Agent 工具」系统

```
Next.js UI → API Route → Agent（RAG Retriever + Tools）
                ↓
         Postgres（会话）+ 向量库（知识）+ Redis（限流）
                ↓
         LLM Provider（DeepSeek/OpenAI）流式返回
```

要点：检索与工具分离、流式、会话持久化、失败降级（仅 RAG 不调工具）。

### 34. 如何支持「人工审批后继续」Tool 调用？

工具标记 `needsApproval` → 流暂停 → 前端展示 approve/deny → 续流带上 approval 结果（AI SDK tool approval flow）。

---

## 十、HR 行为面试

软技能题（离职原因、冲突、STAR 等）见：

**[HR 行为面试技巧](./hr-behavioural.md)**

---

## Raw 链接

```
https://raw.githubusercontent.com/CswProgrammer/MCP-Server/main/docs/fullstack-ai-agent-interview.md
https://raw.githubusercontent.com/CswProgrammer/MCP-Server/main/docs/hr-behavioural.md
```
