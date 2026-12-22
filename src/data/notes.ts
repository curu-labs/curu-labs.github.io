export const notes = [
  {
    slug: "cloud-desktop",
    title: "接管云电脑，不用再填地址了",
    date: "2026-12-21",
    project: "VBot",
    summary: "从唤醒机器到连上桌面，中间还要等一个服务启动。",
    sections: [
      {
        heading: "扫个码，先填地址？",
        paragraphs: [
          "VBot 在云电脑上打开报表，网页弹出了登录二维码。你点「接管」，旧版工作台却先让你填远程桌面地址。",
          "工作台已经知道任务在哪台机器上跑。现在点「接管」，它会自己去取地址。如果云电脑在休眠，就先唤醒它。",
        ],
      },
      {
        heading: "机器启动后，还得等桌面",
        paragraphs: [
          "云电脑的状态变成「运行中」时，提供桌面画面的服务可能还在启动。这时去取地址，后台可能会返回「尚未就绪」。",
          "遇到这种情况，工作台最多再试五次。拿到临时地址和票据后，先核对站点和路径，再加载桌面。五次都没等到服务启动，才会提示稍后再试。",
          "如果选择「旁观」，就只能看画面。即使用 Tab 键切换焦点，也不会把键盘输入送到云电脑上。",
        ],
      },
    ],
    links: [
      { label: "工作台如何连接云电脑", url: "https://github.com/curu-labs/vbot-app/pull/22" },
      { label: "后台如何代理桌面连接", url: "https://github.com/curu-labs/vbot-controld/pull/25" },
    ],
  },
  {
    slug: "git-connections",
    title: "两个 GitHub 连接，选哪个？",
    date: "2026-12-16",
    project: "VBot Hub",
    summary: "评审 PR 用 GitHub 就够了。要开 Issue 或改文件，再选 GitHub (MCP)。",
    sections: [
      {
        heading: "从评审意见到补测试",
        paragraphs: [
          "假设代码评审员在一个 PR 里发现，导出空列表会报错。它建议补一条测试。经你批准，这条意见就能发到 PR 里。用普通的 GitHub 连接就够了。",
          "要开一个 Issue 跟踪这个问题，或者新建分支把测试补上，就得用 GitHub (MCP)。这个连接还可以查看 Actions 的运行记录。",
        ],
      },
      {
        heading: "评论也需要写权限",
        paragraphs: [
          "普通连接可以提交评审意见，叫它「只读」容易让人误会。即使只用它做评审，也要核对账号能访问哪些仓库、能否发表评论。",
          "Gitea 也分这两种连接。用自建的 Gitea 时，记得把配置里的示例地址换成自己服务器的地址。",
        ],
      },
    ],
    links: [
      { label: "GitHub 评审连接配置", url: "https://github.com/curu-labs/vbot-hub/blob/main/mcp/github.json" },
      { label: "GitHub MCP 连接配置", url: "https://github.com/curu-labs/vbot-hub/blob/main/mcp/github-mcp.json" },
      { label: "两种连接的合入记录", url: "https://github.com/curu-labs/vbot-hub/pull/5" },
    ],
  },
  {
    slug: "resume-after-approval",
    title: "点下批准时，工作区已经休眠了",
    date: "2026-12-14",
    project: "VCoder Cloud",
    summary: "等回复的进程已经退出，谁来推送分支、创建 PR？",
    sections: [
      {
        heading: "一条迟到的回复",
        paragraphs: [
          "VCoder 发来一份补丁，请你确认能否创建 PR。你晚了半小时才点「批准」。这段时间里，Coder 工作区可能已经休眠，等回复的进程也退出了。",
          "如果审批请求只存在进程里，这条回复就没处送了。为此，VCoder Cloud 在发出请求时就把提审参数和会话编号写进数据库。",
        ],
      },
      {
        heading: "工作区醒来以后",
        paragraphs: [
          "收到批准后，后台会按需唤醒工作区。如果原进程还在，后台就把审批结果交还给它。",
          "如果进程已经退出，后台会读出提审参数，用工作树里的改动创建或更新 PR，再用原来的会话编号启动 VCoder，把结果发回这次会话。",
          "这一步依赖工作区的持久卷。数据库里存着审批记录，没提交的代码还在工作树里。如果工作树已被清理，单靠审批记录恢复不了那份改动。",
        ],
      },
    ],
    links: [
      { label: "工作区休眠后的恢复逻辑", url: "https://github.com/curu-labs/vcoder-cloud/pull/3" },
      { label: "从批准到创建 PR 的端到端测试", url: "https://github.com/curu-labs/vcoder-cloud/blob/main/internal/cloudtask/vcoder_e2e_test.go" },
    ],
  },
];
